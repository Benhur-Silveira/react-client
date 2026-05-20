import { Dropdown } from "../dropdown/Dropdown";
import "./pagination.scss";

/**
 * Componente de Paginação para listagem de dados.
 *
 * @param {Object} props - Propriedades do componente.
 * @param {number} props.page - Página atual (1-indexed).
 * @param {number} props.totalPages - Total de páginas disponíveis.
 * @param {number} props.pageSize - Quantidade de itens por página.
 * @param {number} props.totalItems - Total de itens na base de dados.
 * @param {(page: number) => void} props.onPageChange - Callback chamado ao trocar de página.
 * @param {(size: number) => void} props.onPageSizeChange - Callback chamado ao trocar a quantidade de itens por página.
 * @param {Array<{label: string, value: number}>} [props.pageSizeOptions] - Opções para o seletor de quantidade de itens.
 */
export const Pagination = ({
  page = 1,
  totalPages = 1,
  pageSize = 5,
  totalItems = 0,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = [
    { label: "5 Itens", value: 5 },
    { label: "10 Itens", value: 10 },
    { label: "20 Itens", value: 20 },
    { label: "30 Itens", value: 30 },
    { label: "40 Itens", value: 40 },
    { label: "50 Itens", value: 50 },
  ],
}) => {
  const firstItem = totalItems === 0 ? 0 : (page - 1) * pageSize + 1;
  const lastItem = Math.min(page * pageSize, totalItems);

  // Gera a lista de páginas a exibir (máx. 5, com elipses se necessário)
  const getPageNumbers = () => {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    if (page <= 3) return [1, 2, 3, 4, 5];
    if (page >= totalPages - 2)
      return [
        totalPages - 4,
        totalPages - 3,
        totalPages - 2,
        totalPages - 1,
        totalPages,
      ];
    return [page - 2, page - 1, page, page + 1, page + 2];
  };

  const pages = getPageNumbers();

  return (
    <nav
      className="c-pagination"
      aria-label="Navegação de páginas"
      role="navigation"
    >
      {/* Lado esquerdo: seletor de itens + texto de exibição */}
      <div className="c-pagination__left">
        <div className="c-pagination__page-size">
          <Dropdown
            options={pageSizeOptions}
            value={pageSize}
            onChange={(value) => {
              onPageSizeChange?.(value);
              onPageChange?.(1);
            }}
            placeholder="Itens por página"
          />
        </div>

        <span
          className="c-pagination__info"
          aria-live="polite"
          aria-atomic="true"
        >
          {totalItems === 0
            ? "Nenhum item encontrado"
            : `Exibindo ${firstItem} a ${lastItem} de ${totalItems} itens`}
        </span>
      </div>

      {/* Lado direito: controles de página */}
      <div className="c-pagination__controls">
        <button
          type="button"
          className="c-pagination__btn c-pagination__btn--nav"
          onClick={() => onPageChange?.(page - 1)}
          disabled={page <= 1}
          aria-label="Página anterior"
        >
          <span
            style={{ color: "#00633D", fontSize: "20px" }}
            aria-hidden="true"
            className="material-symbols-outlined"
          >
            arrow_back_ios
          </span>
        </button>

        {pages.map((p) => (
          <button
            key={p}
            type="button"
            className={`c-pagination__btn c-pagination__btn--page${
              p === page ? " c-pagination__btn--active" : ""
            }`}
            onClick={() => onPageChange?.(p)}
            aria-label={`Página ${p}`}
            aria-current={p === page ? "page" : undefined}
          >
            {p}
          </button>
        ))}

        <button
          type="button"
          className="c-pagination__btn c-pagination__btn--nav "
          onClick={() => onPageChange?.(page + 1)}
          disabled={page >= totalPages}
          aria-label="Próxima página"
        >
          <span
            aria-hidden="true"
            style={{ color: "#00633D", fontSize: "20px" }}
            className="material-symbols-outlined"
          >
            arrow_forward_ios
          </span>
        </button>
      </div>
    </nav>
  );
};
