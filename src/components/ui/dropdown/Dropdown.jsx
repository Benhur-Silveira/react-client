/* eslint-disable react-hooks/preserve-manual-memoization */
import React, { useState, useRef, useEffect, useCallback, useId } from "react";
import "./dropdown.scss";

function useNearEdges(ref, distance = 20) {
  const [edges, setEdges] = useState({
    top: false,
    right: false,
    bottom: false,
    left: false,
  });

  useEffect(() => {
    const checkEdges = () => {
      if (!ref.current) return;

      const rect = ref.current.getBoundingClientRect();

      setEdges({
        top: rect.top <= distance,
        left: rect.left <= distance,
        right: rect.right >= window.innerWidth - distance,
        bottom: rect.bottom >= window.innerHeight - distance,
        distanteBottom: window.innerHeight - rect.bottom,
      });
    };

    checkEdges();

    window.addEventListener("resize", checkEdges);
    window.addEventListener("scroll", checkEdges);

    return () => {
      window.removeEventListener("resize", checkEdges);
      window.removeEventListener("scroll", checkEdges);
    };
  }, [ref, distance]);

  return edges;
}

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────

/**
 * @typedef {Object} DropdownOption
 * @property {string|number} value  – unique identifier
 * @property {string}        label  – display text
 * @property {string}       [icon]  – emoji or symbol prefix
 * @property {boolean}      [disabled]
 * @property {string}       [group] – group header label
 */

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

/** Group flat option list by their `group` field. */
function groupOptions(options) {
  const groups = [];
  let current = null;

  for (const opt of options) {
    if (opt.group && opt.group !== current?.label) {
      current = { label: opt.group, items: [] };
      groups.push(current);
    } else if (!opt.group && current?.label) {
      current = { label: null, items: [] };
      groups.push(current);
    } else if (!current) {
      current = { label: null, items: [] };
      groups.push(current);
    }
    current.items.push(opt);
  }

  return groups;
}

// ─────────────────────────────────────────────────────────────────────────────
// Dropdown
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Componente de Dropdown (Select) acessível seguindo os padrões WAI-ARIA.
 *
 * Suporta navegação por teclado, filtragem (opcional), agrupamento e estados de erro/loading.
 *
 * @param {Object} props - Propriedades do componente.
 * @param {DropdownOption[]} props.options - Lista de opções do dropdown.
 * @param {string | number | null} props.value - Valor selecionado (controlado).
 * @param {(value: string | number) => void} props.onChange - Função chamada ao selecionar uma opção.
 * @param {string} [props.placeholder] - Texto exibido quando nada está selecionado.
 * @param {string} [props.label] - Rótulo para acessibilidade (lido por leitores de tela).
 * @param {string} [props.searchPlaceholder] - Se fornecido, habilita um campo de busca no topo da lista.
 * @param {boolean} [props.disabled] - Desabilita a interação com o componente.
 */
export function Dropdown({
  options = [],
  value = null,
  onChange,
  placeholder = "Select an option",
  label,
  searchPlaceholder,
  disabled = false,
}) {
  const uid = useId();
  const triggerId = `un-dropdown-trigger-${uid}`;
  const listboxId = `un-dropdown-listbox-${uid}`;
  const labelId = `un-dropdown-label-${uid}`;
  const searchId = `un-dropdown-search-${uid}`;

  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [searchQuery, setSearchQuery] = useState("");

  const [height, setHeight] = useState(0);

  const triggerRef = useRef(null);
  const listboxRef = useRef(null);
  const searchRef = useRef(null);
  const typeaheadRef = useRef("");
  const typeaheadTimer = useRef(null);

  // ── Filtered + enabled options ─────────────────────────────────────────────
  const filteredOptions = options.filter((opt) =>
    opt.label.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  // Flat list of selectable (non-disabled) options for keyboard nav
  const navigableOptions = filteredOptions.filter((o) => !o.disabled);

  const selectedOption = options.find((o) => o.value === value) ?? null;

  // ── Open / close ───────────────────────────────────────────────────────────
  const openDropdown = useCallback(() => {
    if (disabled) return;
    setIsOpen(true);
    setActiveIndex(
      selectedOption
        ? navigableOptions.findIndex((o) => o.value === selectedOption.value)
        : 0,
    );
  }, [disabled, selectedOption, navigableOptions]);

  const closeDropdown = useCallback(() => {
    setIsOpen(false);
    setSearchQuery("");
    setActiveIndex(-1);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    function handleClickOutside(e) {
      if (
        !triggerRef.current?.contains(e.target) &&
        !listboxRef.current?.contains(e.target)
      ) {
        closeDropdown();
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, closeDropdown]);

  // ── Focus search on open ──────────────────────────────────────────────────
  useEffect(() => {
    if (isOpen && searchPlaceholder) {
      // Defer so the listbox is painted first
      requestAnimationFrame(() => searchRef.current?.focus());
    }
  }, [isOpen, searchPlaceholder]);

  // Scroll active option into view
  useEffect(() => {
    if (activeIndex < 0 || !listboxRef.current) return;
    const items = listboxRef.current.querySelectorAll('[role="option"]');
    items[activeIndex]?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  // ── Select an option ──────────────────────────────────────────────────────
  const selectOption = useCallback(
    (opt) => {
      if (opt.disabled) return;
      onChange?.(opt.value);
      closeDropdown();
      triggerRef.current?.focus();
    },
    [onChange, closeDropdown],
  );

  // ── Keyboard – trigger ────────────────────────────────────────────────────
  function handleTriggerKeyDown(e) {
    switch (e.key) {
      case "Enter":
      case " ":
        e.preventDefault();
        if (isOpen) {
          if (activeIndex >= 0) selectOption(navigableOptions[activeIndex]);
          else closeDropdown();
        } else {
          openDropdown();
        }
        break;
      case "ArrowDown":
        e.preventDefault();
        if (!isOpen) {
          openDropdown();
        } else {
          setActiveIndex((i) => Math.min(i + 1, navigableOptions.length - 1));
        }
        break;
      case "ArrowUp":
        e.preventDefault();
        if (!isOpen) {
          openDropdown();
        } else {
          setActiveIndex((i) => Math.max(i - 1, 0));
        }
        break;
      case "Home":
        e.preventDefault();
        if (isOpen) setActiveIndex(0);
        break;
      case "End":
        e.preventDefault();
        if (isOpen) setActiveIndex(navigableOptions.length - 1);
        break;
      case "Escape":
        e.preventDefault();
        closeDropdown();
        break;
      default:
        // Type-ahead (printable chars)
        if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
          clearTimeout(typeaheadTimer.current);
          typeaheadRef.current += e.key.toLowerCase();

          const match = navigableOptions.findIndex((o) =>
            o.label.toLowerCase().startsWith(typeaheadRef.current),
          );
          if (match >= 0) {
            if (!isOpen) openDropdown();
            setActiveIndex(match);
          }

          typeaheadTimer.current = setTimeout(() => {
            typeaheadRef.current = "";
          }, 500);
        }
    }
  }

  // ── Keyboard – listbox options ────────────────────────────────────────────
  function handleListboxKeyDown(e) {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActiveIndex((i) => Math.min(i + 1, navigableOptions.length - 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        setActiveIndex((i) => Math.max(i - 1, 0));
        break;
      case "Home":
        e.preventDefault();
        setActiveIndex(0);
        break;
      case "End":
        e.preventDefault();
        setActiveIndex(navigableOptions.length - 1);
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        if (activeIndex >= 0) selectOption(navigableOptions[activeIndex]);
        break;
      case "Escape":
        e.preventDefault();
        closeDropdown();
        triggerRef.current?.focus();
        break;
      case "Tab":
        closeDropdown();
        break;
      default:
        break;
    }
  }

  // ── Render ────────────────────────────────────────────────────────────────
  const grouped = groupOptions(filteredOptions);

  // Map from navigable-option value → its index in navigableOptions
  const navIndexMap = new Map(navigableOptions.map((o, i) => [o.value, i]));

  useEffect(() => {
    if (listboxRef.current) {
      setHeight(listboxRef.current.offsetHeight + 20);
    }
  }, [isOpen]);

  const { bottom, distanteBottom } = useNearEdges(triggerRef, height || 20);

  return (
    <div className="un-dropdown">
      {label && (
        <span id={labelId} className="sr-only">
          {label}
        </span>
      )}

      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-labelledby={label ? `${labelId} ${triggerId}` : undefined}
        aria-disabled={disabled}
        disabled={disabled}
        className="un-dropdown__trigger"
        onClick={() => (isOpen ? closeDropdown() : openDropdown())}
        onKeyDown={handleTriggerKeyDown}
      >
        <span
          className={
            "un-dropdown__trigger-text" +
            (selectedOption ? "" : " un-dropdown__trigger-text--placeholder")
          }
        >
          {selectedOption
            ? `${selectedOption.icon ? selectedOption.icon + " " : ""}${selectedOption.label}`
            : placeholder}
        </span>

        {/* Chevron icon */}
        <svg
          className="un-dropdown__arrow"
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {/* ── Listbox ─────────────────────────────────────────────────────── */}
      {isOpen && (
        <ul
          ref={listboxRef}
          id={listboxId}
          role="listbox"
          aria-labelledby={label ? labelId : triggerId}
          data-bottom={bottom}
          style={{ "--distante-bottom": `${distanteBottom - height + 40}px` }}
          aria-activedescendant={
            activeIndex >= 0
              ? `un-option-${uid}-${navigableOptions[activeIndex]?.value}`
              : undefined
          }
          tabIndex={searchPlaceholder ? -1 : 0}
          className="un-dropdown__listbox"
          onKeyDown={handleListboxKeyDown}
        >
          {/* Optional search */}
          {searchPlaceholder && (
            <li role="presentation" className="un-dropdown__search-wrapper">
              <input
                ref={searchRef}
                id={searchId}
                type="search"
                autoComplete="off"
                className="un-dropdown__search"
                placeholder={searchPlaceholder}
                value={searchQuery}
                aria-label="Search options"
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    e.stopPropagation();
                    closeDropdown();
                    triggerRef.current?.focus();
                  } else {
                    handleListboxKeyDown(e);
                  }
                }}
              />
            </li>
          )}

          {/* Empty state */}
          {filteredOptions.length === 0 && (
            <li role="presentation" className="un-dropdown__empty">
              No options found
            </li>
          )}

          {/* Option groups */}
          {grouped.map((group, gi) => (
            <React.Fragment key={gi}>
              {/* Divider between groups */}
              {gi > 0 && (
                <li role="presentation" className="un-dropdown__divider" />
              )}

              {/* Group label */}
              {group.label && (
                <li
                  role="presentation"
                  id={`un-group-${uid}-${gi}`}
                  className="un-dropdown__group-label"
                >
                  {group.label}
                </li>
              )}

              {group.items.map((opt) => {
                const navIdx = navIndexMap.get(opt.value);
                const isFocused = !opt.disabled && navIdx === activeIndex;
                const isSelected = opt.value === value;

                return (
                  <li
                    key={opt.value}
                    id={`un-option-${uid}-${opt.value}`}
                    role="option"
                    aria-selected={isSelected}
                    aria-checked={isSelected}
                    aria-disabled={opt.disabled || undefined}
                    aria-setsize={navigableOptions.length}
                    aria-posinset={opt.disabled ? undefined : (navIdx ?? 0) + 1}
                    className={
                      "un-dropdown__option" +
                      (isFocused ? " un-dropdown__option--focused" : "") +
                      (opt.disabled ? " un-dropdown__option--disabled" : "")
                    }
                    onClick={() => selectOption(opt)}
                    onMouseEnter={() => {
                      if (!opt.disabled && navIdx !== undefined)
                        setActiveIndex(navIdx);
                    }}
                  >
                    {opt.icon && (
                      <span
                        className="un-dropdown__option-icon"
                        aria-hidden="true"
                      >
                        {opt.icon}
                      </span>
                    )}
                    <span className="un-dropdown__option-label text-nowrap">
                      {opt.label}
                    </span>

                    {/* Checkmark for selected */}
                    <svg
                      className="un-dropdown__option-check"
                      aria-hidden="true"
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </li>
                );
              })}
            </React.Fragment>
          ))}
        </ul>
      )}
    </div>
  );
}
