import "./cardContratoSkeleton.scss";

/**
 * Skeleton de carregamento para o CardContrato.
 * Espelha exatamente o layout do card real.
 */
export const CardContratoSkeleton = () => (
  <div className="card-contrato-skeleton" aria-hidden="true">
    {/* Badges: situação + favorito */}
    <div className="ccs__badges">
      <span className="ccs__bone ccs__bone--badge" />
      <span className="ccs__bone ccs__bone--icon" />
    </div>

    {/* Grupo de Contrato */}
    <div className="ccs__row">
      <span className="ccs__bone ccs__bone--label" />
      <span className="ccs__bone ccs__bone--value ccs__bone--value-lg" />
    </div>

    {/* Contrato */}
    <div className="ccs__row">
      <span className="ccs__bone ccs__bone--label" />
      <span className="ccs__bone ccs__bone--value ccs__bone--value-md" />
    </div>
  </div>
);

/**
 * Lista de N skeletons para preencher o espaço durante o loading.
 * @param {{ count?: number }} props
 */
export const CardContratoSkeletonList = ({ count = 5 }) => (
  <ul
    role="list"
    aria-label="Carregando lista de contratos"
    aria-busy="true"
    style={{ listStyle: "none", padding: 0, margin: 0 }}
    className="d-flex flex-column gap-3"
  >
    {Array.from({ length: count }).map((_, i) => (
      <li key={i} className="w-100" role="listitem">
        <CardContratoSkeleton />
      </li>
    ))}
  </ul>
);
