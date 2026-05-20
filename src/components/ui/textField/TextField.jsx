import "./textField.scss";

/**
 * Componente de campo de texto customizado da Unimed.
 *
 * @param {Object} props - Propriedades do componente.
 * @param {string} [props.label] - Rótulo exibido acima do campo.
 * @param {string} [props.placeholder] - Texto de dica dentro do campo.
 * @param {string | number} props.value - Valor atual do campo (controlado).
 * @param {Function} props.onChange - Callback chamado ao alterar o valor.
 * @param {string} [props.type] - Tipo do input (text, password, email, etc).
 * @param {string} [props.iconLeft] - Nome do ícone do Material Symbols para exibir à esquerda.
 * @param {string} [props.iconRight] - Nome do ícone do Material Symbols para exibir à direita.
 * @param {string} [props.helpText] - Texto de auxílio exibido abaixo do campo.
 * @param {string} [props.error] - Mensagem de erro que muda o estado visual do campo.
 * @param {boolean} [props.required] - Indica se o campo é obrigatório.
 * @param {boolean} [props.loading] - Exibe um spinner de carregamento dentro do campo.
 * @param {React.InputHTMLAttributes<HTMLInputElement>} props - Todas as outras propriedades nativas de um input HTML.
 */
export const TextField = ({
  label,
  placeholder,
  value,
  onChange,
  type,
  iconLeft,
  iconRight,
  helpText,
  error,
  required,
  loading,
  ...props
}) => {
  return (
    <div className="un-textfield w-100">
      {label && (
        <label htmlFor={props.id} className="un-label-textfield">
          {label}{" "}
          {required && (
            <>
              <span className="required">*</span>
              <span className="sr-only">(Campo Obrigatório)</span>
            </>
          )}
        </label>
      )}

      <div className="container-input-textfield" data-error={!!error}>
        {iconLeft && (
          <span aria-hidden="true" className="material-symbols-outlined">
            {iconLeft}
          </span>
        )}
        <input
          className="un-textfield-input w-100"
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          {...props}
        />
        {iconRight && (
          <span aria-hidden="true" className="material-symbols-outlined">
            {iconRight}
          </span>
        )}
        {loading && (
          <span
            aria-hidden="true"
            className="material-symbols-outlined spinner-loading"
          >
            progress_activity
          </span>
        )}
      </div>

      {error && (
        <div className="un-textfield-error">
          <span aria-hidden="true" className="material-symbols-outlined">
            error
          </span>
          <span className="error-text">{error}</span>
        </div>
      )}
      {helpText && <p className="un-textfield-helptext">{helpText}</p>}
    </div>
  );
};
