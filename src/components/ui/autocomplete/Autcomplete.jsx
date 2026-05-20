// AutoComplete.jsx
import { useEffect, useId, useRef, useState } from "react";
import "./autoComplete.scss";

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

export function AutoComplete({
  label,
  required,
  placeholder = "Buscar...",
  iconLeft,
  options = [],
  value,
  onChange,
  noResultsText = "Nenhum resultado encontrado",
  name,
  disabled = false,
  helperText,
  error,
  autoComplete = "on",
  onClearError,
}) {
  const id = useId();

  const containerRef = useRef(null);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const optionRefs = useRef([]);

  const labelPorValue = Object.fromEntries(
    options.map((option) => [option.value, option.label]),
  );

  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState(labelPorValue[value] || "");
  const [highlightedIndex, setHighlightedIndex] = useState(-1);

  const [heightList, setHeightList] = useState(0);

  const filteredOptions = options.filter((option) => {
    if (autoComplete === "off") return options;
    return option.label.toLowerCase().includes(inputValue.toLowerCase());
  });

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target) &&
        !listRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
        setHighlightedIndex(-1);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (highlightedIndex < 0) return;

    const element = optionRefs.current[highlightedIndex];

    if (element) {
      element.scrollIntoView({
        block: "nearest",
        behavior: "smooth",
      });
    }
  }, [highlightedIndex]);

  const handleSelect = (option) => {
    setInputValue(option.label);
    setIsOpen(false);
    setHighlightedIndex(-1);

    onChange?.({ target: { name, value: option.value } });
    onClearError?.();
  };

  const handleKeyDown = (event) => {
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();

        if (!isOpen) {
          setIsOpen(true);
          return;
        }

        setHighlightedIndex((prev) =>
          prev < filteredOptions.length - 1 ? prev + 1 : 0,
        );

        break;

      case "ArrowUp":
        event.preventDefault();

        setHighlightedIndex((prev) =>
          prev > 0 ? prev - 1 : filteredOptions.length - 1,
        );

        break;

      case "Home":
        event.preventDefault();
        setHighlightedIndex(0);
        break;
      case "End":
        event.preventDefault();
        setHighlightedIndex(filteredOptions.length - 1);
        break;

      case "Enter":
        if (isOpen && highlightedIndex >= 0) {
          event.preventDefault();

          handleSelect(filteredOptions[highlightedIndex]);
        }

        break;

      case "Escape":
        setIsOpen(false);
        setHighlightedIndex(-1);
        break;

      case "Tab":
        setIsOpen(false);
        setHighlightedIndex(-1);
        break;

      default:
        break;
    }
  };

  useEffect(() => {
    if (listRef.current) {
      setHeightList(listRef.current.offsetHeight + 20);
    }
  }, [isOpen]);

  const { bottom, distanteBottom } = useNearEdges(inputRef, heightList || 50);

  return (
    <div
      ref={containerRef}
      className="un-autocomplete d-flex flex-column gap-2 w-100"
    >
      <label className="m-0" htmlFor={name}>
        {label}
        {required && (
          <>
            <span className="required">*</span>
            <span className="sr-only">(Campo obrigatório)</span>
          </>
        )}
      </label>

      <div
        className="un-autocomplete-trigger"
        data-open={isOpen}
        data-error={!!error}
        onClick={() => {
          if (!disabled) setIsOpen((prev) => !prev);
        }}
      >
        {iconLeft && (
          <span className="material-symbols-rounded icon-left">{iconLeft}</span>
        )}
        <input
          ref={inputRef}
          value={inputValue}
          id={name}
          name={name}
          type="text"
          placeholder={placeholder}
          disabled={disabled}
          readOnly={autoComplete === "off"}
          role="combobox"
          aria-expanded={isOpen}
          aria-controls={`${id}-listbox`}
          aria-autocomplete="list"
          aria-activedescendant={
            highlightedIndex >= 0
              ? `${id}-option-${highlightedIndex}`
              : undefined
          }
          onKeyDown={handleKeyDown}
          onChange={(event) => {
            setInputValue(event.target.value);
            setHighlightedIndex(-1);
          }}
        />
        {inputValue?.length > 0 && autoComplete === "on" ? (
          <button
            className="btn-unstyled d-flex b-radius-4"
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setInputValue("");
              setHighlightedIndex(-1);
              onChange?.({ target: { name, value: "" } });
              inputRef?.current?.focus();
              setIsOpen(true);
            }}
          >
            <span
              aria-hidden="true"
              className="material-symbols-rounded f-size-6"
            >
              close_small
            </span>
          </button>
        ) : (
          <span
            aria-hidden="true"
            className="material-symbols-rounded arrow-icon"
          >
            keyboard_arrow_down
          </span>
        )}
      </div>
      {isOpen && (
        <ul
          data-bottom={bottom}
          ref={listRef}
          role="listbox"
          id={`${id}-listbox`}
          className="un-autocomplete-list"
          style={{
            visibility: isOpen ? "visible" : "hidden",
            "--distante-bottom": `${distanteBottom - heightList + 40}px`,
          }}
        >
          {filteredOptions.map((option, index) => (
            <li
              ref={(el) => {
                optionRefs.current[index] = el;
              }}
              key={option.value}
              role="option"
              aria-selected={highlightedIndex === index}
              data-selected={highlightedIndex === index}
              onClick={() => handleSelect(option)}
              className="un-autocomplete-list-item w-100"
              onMouseEnter={() => setHighlightedIndex(index)}
              onMouseDown={(event) => {
                event.preventDefault();
                handleSelect(option);
              }}
            >
              {option.label}
            </li>
          ))}

          {filteredOptions.length === 0 && (
            <li className="un-autocomplete-list-item w-100 text-center">
              <span className="error-text">{noResultsText}</span>
            </li>
          )}
        </ul>
      )}
      {error && (
        <div className="un-autocomplete-error">
          <span aria-hidden="true" className="material-symbols-outlined">
            error
          </span>
          <span className="error-text">{error}</span>
        </div>
      )}
      {helperText && <p className="un-autocomplete-helptext">{helperText}</p>}
    </div>
  );
}
