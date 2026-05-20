import React, {
  useState,
  useRef,
  useEffect,
  useId,
  useLayoutEffect,
} from "react";
import "./autocompleteMultiSelect.scss";
import { CheckBox } from "../checkbox/Checkbox";

/**
 * AutocompleteMultiselect component.
 *
 * @param {object} props
 * @param {string} [props.label="Grupo de Contratos Permitidos *"] - Texto do label exibido acima do campo.
 * @param {string} [props.placeholder="Selecione o tipo de usuário"] - Texto de placeholder do input.
 * @param {Array<{label: string, value: string}>} [props.options=[]] - Lista de opções disponíveis para seleção.
 * @param {Array<{label: string, value: string}>} [props.defaultValue=[]] - Itens selecionados por padrão.
 * @param {function(Array<{label: string, value: string}>): void} [props.onChange] - Callback disparado quando a seleção muda.
 * @param {string} props.name - Nome do input para associação de label e formulário.
 *
 * @returns {JSX.Element}
 */
export const AutocompleteMultiselect = ({
  label = "Grupo de Contratos Permitidos *",
  placeholder = "Selecione o tipo de usuário",
  options = [],
  defaultValue = [],
  onChange,
  name,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedItems, setSelectedItems] = useState(defaultValue);
  const [focusedIndex, setFocusedIndex] = useState(-1);

  const [exibirMais, setExibirMais] = useState(false);
  const [precisaBotao, setPrecisaBotao] = useState(false);

  const [indiceCorte, setIndiceCorte] = useState(Infinity);

  const containerRef = useRef(null);
  const inputRef = useRef(null);
  const tagsRef = useRef(null);
  const optionRefs = useRef([]);

  const listboxId = useId();
  const labelId = useId();

  // Filtra as opções com base no termo digitado
  const filteredOptions = options.filter((option) =>
    option.label.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  // Verifica se todos os itens filtrados já estão selecionados
  const isAllSelected =
    filteredOptions.length > 0 &&
    filteredOptions.every((opt) =>
      selectedItems.some((sel) => sel.value === opt.value),
    );

  // Dispara o callback sempre que a seleção mudar
  const updateSelection = (newSelection) => {
    setSelectedItems(newSelection);
    if (onChange) {
      onChange(newSelection);
    }
  };

  // Fechar o dropdown ao clicar fora do componente
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
        setFocusedIndex(-1);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Alterna a seleção de um item individual
  const handleToggleSelect = (item) => {
    const isSelected = selectedItems.some((sel) => sel.value === item.value);
    let newSelection;

    if (isSelected) {
      newSelection = selectedItems.filter((sel) => sel.value !== item.value);
    } else {
      newSelection = [...selectedItems, item];
    }

    updateSelection(newSelection);
    inputRef.current?.focus();
  };

  // Alterna a seleção de "Selecionar todos" (apenas para o que está visível no filtro)
  const handleToggleSelectAll = () => {
    let newSelection;
    if (isAllSelected) {
      newSelection = selectedItems.filter(
        (sel) => !filteredOptions.some((opt) => opt.value === sel.value),
      );
    } else {
      newSelection = [...selectedItems];
      filteredOptions.forEach((opt) => {
        if (!newSelection.some((sel) => sel.value === opt.value)) {
          newSelection.push(opt);
        }
      });
    }
    updateSelection(newSelection);
    inputRef.current?.focus();
  };

  // Gerenciamento de navegação por teclado (Acessibilidade)
  const handleKeyDown = (e) => {
    if (!isOpen && (e.key === "ArrowDown" || e.key === "Enter")) {
      setIsOpen(true);
      return;
    }

    const totalItems = filteredOptions.length + 1; // +1 por causa da opção "Selecionar todos"

    switch (e.key) {
      case "End":
        e.preventDefault();
        setFocusedIndex(totalItems - 1);
        break;
      case "Home":
        e.preventDefault();
        setFocusedIndex(0);
        break;
      case "Escape":
        e.preventDefault();
        e.stopPropagation();
        setIsOpen(false);
        setFocusedIndex(-1);
        break;
      case "ArrowDown":
        e.preventDefault();
        setFocusedIndex((prev) => (prev + 1) % totalItems);
        break;
      case "ArrowUp":
        e.preventDefault();
        setFocusedIndex((prev) => (prev - 1 + totalItems) % totalItems);
        break;
      case "Enter":
        e.preventDefault();
        if (focusedIndex === 0) {
          handleToggleSelectAll();
        } else if (focusedIndex > 0) {
          handleToggleSelect(filteredOptions[focusedIndex - 1]);
        }
        break;
      case "Tab":
        setIsOpen(false);
        break;
      default:
        break;
    }
  };

  useLayoutEffect(() => {
    const tagsContainer = tagsRef.current;
    if (!tagsContainer) return;

    const calcularVisibilidadeTags = () => {
      const filhos = tagsContainer.children;
      let primeiroEscondidoIdx = Infinity;

      // Altura máxima quando o container está fechado (2 linhas)
      const limiteAlturaFechado = 30 * 2 + 4;

      // Percorre todas as tags selecionadas
      for (let i = 0; i < filhos.length; i++) {
        const filho = filhos[i];

        // offsetTop do filho relativo ao container pai direto
        const topoDoFilho = filho.offsetTop;
        const alturaDoFilho = filho.offsetHeight;

        // Se a base do elemento passar do limite de altura de duas linhas,
        // significa que ele foi cortado pelo overflow: hidden
        if (topoDoFilho + alturaDoFilho > limiteAlturaFechado) {
          primeiroEscondidoIdx = i;
          break; // Encontrou a primeira tag escondida, interrompe o loop
        }
      }

      const temOverflow = primeiroEscondidoIdx !== Infinity;

      // Só atualiza se precisar exibir o botão quando estiver fechado
      if (!exibirMais) {
        setPrecisaBotao(temOverflow);
      }

      setIndiceCorte(primeiroEscondidoIdx);
    };

    // Pequeno timeout para garantir que o DOM terminou o ciclo de pintura das tags
    const timer = setTimeout(calcularVisibilidadeTags, 50);

    const observer = new ResizeObserver(calcularVisibilidadeTags);
    observer.observe(tagsContainer);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [selectedItems, exibirMais]); // Monitora corretamente as mudanças de itens

  // Fecha o painel expandido se o utilizador remover itens e tudo couber em 2 linhas novamente
  useEffect(() => {
    if (exibirMais && tagsRef.current) {
      const totalLinesHeight = 30 * 2 + 4;
      if (tagsRef.current.scrollHeight <= totalLinesHeight) {
        setExibirMais(false);
        setPrecisaBotao(false);
        setIndiceCorte(Infinity);
      }
    }
  }, [selectedItems, exibirMais]);

  useEffect(() => {
    if (focusedIndex >= 0) {
      optionRefs.current[focusedIndex]?.scrollIntoView({
        block: "nearest", // Garante que mova o mínimo possível para aparecer
      });
    }
  }, [focusedIndex]);

  return (
    <div className="autocomplete-multiselect" ref={containerRef}>
      <label
        htmlFor={name}
        id={labelId}
        className="autocomplete-label w-content m-0"
      >
        {label}
      </label>

      {/* Input Combobox */}
      <div className={`combobox-wrapper ${isOpen ? "is-open" : ""}`}>
        <span
          className="material-symbols-outlined icon-search"
          aria-hidden="true"
        >
          search
        </span>
        <input
          ref={inputRef}
          id={name}
          name={name}
          type="text"
          role="combobox"
          aria-expanded={isOpen}
          aria-controls={listboxId}
          aria-labelledby={labelId}
          aria-autocomplete="list"
          aria-active-descendant={
            focusedIndex >= 0 ? `option-${focusedIndex}` : undefined
          }
          placeholder={placeholder}
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setIsOpen(true);
            setFocusedIndex(-1);
          }}
          onKeyDown={handleKeyDown}
          onClick={() => setIsOpen(true)}
        />
        <button
          type="button"
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
          tabIndex={-1}
          className={`arrow-toggle ${isOpen ? "up" : "down"}`}
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="material-symbols-outlined">keyboard_arrow_up</span>
        </button>
      </div>

      {/* Menu Dropdown Listbox */}
      {isOpen && (
        <ul
          id={listboxId}
          role="listbox"
          aria-label="Opções disponíveis"
          aria-multiselectable="true"
          className="dropdown-list p-0"
        >
          {/* Opção Selecionar Todos */}
          <li
            ref={(el) => (optionRefs.current[0] = el)}
            id="option-0"
            role="option"
            aria-selected={isAllSelected}
            className={`dropdown-item select-all ${focusedIndex === 0 ? "is-focused" : ""}`}
            onClick={handleToggleSelectAll}
          >
            <CheckBox
              name="select-all"
              checked={isAllSelected}
              onChange={handleToggleSelectAll}
              isIndeterminate={selectedItems.length > 0 && !isAllSelected}
            />
            <span>Selecionar todos</span>
          </li>

          <div className="divider">
            <div className="line" />
          </div>

          {/* Lista Dinâmica baseada em [{label, value}] */}
          {filteredOptions.map((option, index) => {
            const actualIndex = index + 1;
            const isSelected = selectedItems.some(
              (sel) => sel.value === option.value,
            );

            return (
              <li
                ref={(el) => (optionRefs.current[actualIndex] = el)}
                key={option.value}
                id={`option-${actualIndex}`}
                role="option"
                aria-selected={isSelected}
                className={`dropdown-item ${focusedIndex === actualIndex ? "is-focused" : ""}`}
                onClick={() => handleToggleSelect(option)}
              >
                <CheckBox checked={isSelected} tabIndex={-1} />

                <span>{option.label}</span>
              </li>
            );
          })}

          {filteredOptions.length === 0 && (
            <li className="no-options">Nenhum resultado encontrado</li>
          )}
        </ul>
      )}

      {selectedItems.length > 0 && (
        <>
          <div
            ref={tagsRef}
            aria-label="Itens selecionados"
            className="tags-container"
            aria-live="polite"
            data-exibir-mais={exibirMais}
            style={{ "--ac-tag-max-lines": selectedItems.length }}
          >
            {selectedItems.map((item, index) => {
              const estaOcultoPeloOverflow =
                !exibirMais && index >= indiceCorte;

              return (
                <span key={item.value} className="tag">
                  {item.label}
                  <button
                    type="button"
                    aria-label={`Remover ${item.label}`}
                    onClick={() => handleToggleSelect(item)}
                    tabIndex={estaOcultoPeloOverflow ? -1 : 0}
                  >
                    <span className="material-symbols-outlined f-size-5">
                      close_small
                    </span>
                  </button>
                </span>
              );
            })}
          </div>

          {precisaBotao && (
            <div className="tags-container">
              <span className="tag d-flex align-items-center w-content justify-content-between">
                Exibir {exibirMais ? "menos" : "mais"}
                <button
                  type="button"
                  className="btn-unstyled"
                  aria-label={`${exibirMais ? "Exibir menos" : "Exibir mais"}`}
                  onClick={() => setExibirMais(!exibirMais)}
                >
                  <span className="material-symbols-outlined f-size-5">
                    {exibirMais ? "keyboard_arrow_up" : "keyboard_arrow_down"}
                  </span>
                </button>
              </span>
            </div>
          )}
        </>
      )}
    </div>
  );
};
