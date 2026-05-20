import "./button.scss";

/**
 * Componente de botão customizado da Unimed.
 *
 * @param {Object} props - Propriedades do componente.
 * @param {React.ReactNode} props.children - Conteúdo interno do botão.
 * @param {"small" | "large"} [props.size] - Tamanho do botão. O padrão é médio.
 * @param {"secondary" | "tertiary"|"danger"} [props.variant] - Variante visual do botão. O padrão é primary.
 * @param {string} [props.className] - Classes CSS adicionais.
 * @param {string} [props.iconLeft] - Nome do ícone do Material Symbols para exibir à esquerda.
 * @param {string} [props.iconRight] - Nome do ícone do Material Symbols para exibir à direita.
 * @param {boolean} [props.loading] - Estado de carregamento que exibe um spinner.
 * @param {React.ButtonHTMLAttributes<HTMLButtonElement>} props - Todas as outras propriedades nativas de um botão HTML.
 */
export const Button = ({
  children,
  size,
  variant,
  className,
  iconLeft,
  iconRight,
  loading,
  ...props
}) => {
  const classNames = ["un-btn", className].join(" ");

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      props.onClick(e);
    }
  };

  return (
    <button
      className={classNames}
      data-size={size}
      data-variant={variant}
      data-loading={loading}
      {...props}
      onKeyDown={handleKeyDown}
    >
      {iconLeft && (
        <span aria-hidden="true" className="material-symbols-outlined">
          {iconLeft}
        </span>
      )}
      {children}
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
    </button>
  );
};
