import { useId } from "react";
import "./ToggleSwitch.scss";

/**
 * ToggleSwitch component.
 *
 * @param {object} props
 * @param {string} [props.label=""] - Texto exibido próximo ao botão.
 * @param {boolean} [props.checked=false] - Estado atual do toggle.
 * @param {boolean} [props.disabled=false] - Se o toggle está desabilitado.
 * @param {function({ target: { value: boolean, name: string } }): void} [props.onChange] - Callback chamado quando o estado muda.
 * @param {boolean} [props.required] - Indica se o campo é obrigatório.
 * @param {string} [props.name] - Nome usado no evento de mudança.
 *
 * @returns {JSX.Element}
 */
export const ToggleSwitch = ({
  label = "",
  checked = false,
  disabled = false,
  onChange,
  required,
  name,
  tabIndex = 0,
}) => {
  const toggleId = useId();

  const handleKeyDown = (e) => {
    if (disabled) return;
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      e.stopPropagation();
      if (onChange) onChange({ target: { value: !checked, name } });
    }
  };

  return (
    <div className={`toggle-container ${disabled ? "is-disabled" : ""}`}>
      <button
        id={toggleId}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-disabled={disabled}
        aria-label={label}
        tabIndex={tabIndex}
        disabled={disabled}
        className="toggle-button"
        onClick={(event) => {
          event.stopPropagation();
          onChange && onChange({ target: { value: !checked, name } });
        }}
        onKeyDown={handleKeyDown}
      >
        <span className="toggle-track">
          <span className="toggle-thumb" />
        </span>
      </button>

      {label && (
        <span
          className="toggle-label"
          onClick={(event) => {
            event.stopPropagation();
            !disabled &&
              onChange &&
              onChange({ target: { value: !checked, name } });
          }}
        >
          {label}

          {required && (
            <>
              <span className="required">*</span>
              <span className="sr-only">(Campo Obrigatório)</span>
            </>
          )}
        </span>
      )}
    </div>
  );
};
