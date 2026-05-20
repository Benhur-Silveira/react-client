import "./emptyState.scss";

// Ícone: documento + lupa (sem resultado)
const IconNoResult = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="48"
    height="48"
    viewBox="0 0 48 48"
    fill="none"
    aria-hidden="true"
    focusable="false"
  >
    {/* Corpo do documento */}
    <path
      d="M10 6C10 4.89543 10.8954 4 12 4H28L38 14V42C38 43.1046 37.1046 44 36 44H12C10.8954 44 10 43.1046 10 42V6Z"
      stroke="#3d3d3d"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    {/* Dobra do canto */}
    <path
      d="M28 4V14H38"
      stroke="#3d3d3d"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    {/* Lupa — círculo */}
    <circle cx="23" cy="30" r="6" stroke="#3d3d3d" strokeWidth="2.5" />
    {/* Lupa — cabo */}
    <path
      d="M27.5 34.5L31 38"
      stroke="#3d3d3d"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  </svg>
);

// Ícone: documento + X (erro)
const IconError = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="48"
    height="48"
    viewBox="0 0 48 48"
    fill="none"
    aria-hidden="true"
    focusable="false"
  >
    {/* Corpo do documento */}
    <path
      d="M10 6C10 4.89543 10.8954 4 12 4H28L38 14V42C38 43.1046 37.1046 44 36 44H12C10.8954 44 10 43.1046 10 42V6Z"
      stroke="#3d3d3d"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    {/* Dobra do canto */}
    <path
      d="M28 4V14H38"
      stroke="#3d3d3d"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    {/* X */}
    <path
      d="M19 25L29 35M29 25L19 35"
      stroke="#3d3d3d"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  </svg>
);

const VARIANTS = {
  empty: {
    icon: <IconNoResult />,
    title: "Nenhum resultado encontrado",
    description:
      "Não encontramos resultados para a sua busca. Tente novamente.",
  },
  error: {
    icon: <IconError />,
    title: "Erro ao carregar dados",
    description:
      "Ocorreu um erro inesperado ao carregar os dados, tente novamente mais tarde.",
  },
};

/**
 * Componente para exibição de estados vazios ou de erro.
 *
 * Oferece variantes visuais predefinidas com ícones e textos adequados para cada situação.
 *
 * @param {Object} props - Propriedades do componente.
 * @param {"empty" | "error"} [props.variant] - Variante do estado (padrão: "empty").
 * @param {string} [props.title] - Título customizado (sobrescreve o padrão da variante).
 * @param {string} [props.description] - Descrição customizada (sobrescreve o padrão da variante).
 */
export const EmptyState = ({ variant = "empty", title, description }) => {
  const preset = VARIANTS[variant] ?? VARIANTS.empty;

  return (
    <div
      className={`c-empty-state c-empty-state--${variant}`}
      role="status"
      aria-live="polite"
    >
      <div className="c-empty-state__icon">{preset.icon}</div>
      <strong className="c-empty-state__title">{title ?? preset.title}</strong>
      <p className="c-empty-state__description">
        {description ?? preset.description}
      </p>
    </div>
  );
};
