import { useState } from "react";
import "./tabela.scss";
import { CheckBox } from "../checkbox/Checkbox";
import { Loader } from "../loader/Loader";
import { Button } from "../button/Button";
import { EmptyState } from "../emptyState/EmptyState";

/**
 * @typedef {Object} Coluna
 * @property {string} key - Identificador único da coluna, deve corresponder à chave no objeto de dados.
 * @property {string} header - Título exibido no cabeçalho da coluna.
 * @property {'left' | 'center' | 'right'} [align] - Alinhamento do texto na coluna.
 * @property {string} [classes] - Classes CSS adicionais para a célula (th e td).
 * @property {Object} [style] - Estilos inline para a célula.
 * @property {(row: Object) => React.ReactNode} [render] - Função customizada para renderizar o conteúdo da célula. Recebe o objeto da linha como argumento.
 */

/**
 * Componente de Tabela genérico e acessível.
 *
 * Oferece suporte para seleção de linhas, estados de carregamento, ações customizadas no cabeçalho
 * e exibição de estados vazios.
 *
 * @param {Object} props - Propriedades do componente.
 * @param {Coluna[]} props.columns - Configuração das colunas da tabela.
 * @param {Object[]} props.data - Lista de objetos a serem exibidos. Cada objeto deve possuir uma propriedade `id` única.
 * @param {boolean} [props.isChecked] - Se verdadeiro, habilita a coluna de seleção (checkbox) em cada linha.
 * @param {boolean} [props.loading] - Se verdadeiro, exibe um loader em vez do conteúdo da tabela.
 * @param {React.ReactNode | ((selectedIds: (string|number)[]) => React.ReactNode)} [props.headerActions] - Ações exibidas no topo da tabela. Pode ser um nó React ou uma função que recebe os IDs selecionados.
 * @param {React.ReactNode | ((selectedIds: (string|number)[]) => React.ReactNode)} [props.onActionSelection] - Ações específicas exibidas apenas quando há itens selecionados.
 * @param {React.ReactNode} [props.filtros] - Espaço reservado para exibição de filtros ou tags de filtragem ativa.
 */

export const Tabela = ({
  columns = [],
  data = [],
  isChecked,
  loading,
  headerActions,
  onActionSelection,
  filtros,
  error,
}) => {
  const [selectedIds, setSelectedIds] = useState([]);

  const handleSelectAll = () => {
    if (selectedIds.length === data.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(data.map((row) => row.id));
    }
  };

  const handleSelect = (id) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((row) => row !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  return (
    <div className="un-tabela">
      <div className="un-tabela-header">
        {typeof headerActions === "function"
          ? headerActions(selectedIds)
          : headerActions}
      </div>

      {!loading && filtros && (
        <div className="un-tabela-filtros">{filtros}</div>
      )}

      {!loading && selectedIds && (
        <div
          className="un-container-selection-actions w-100 "
          data-show={selectedIds.length > 0}
        >
          <div className="d-flex justify-content-between align-items-center w-100 c-px-6 c-py-3">
            <div>
              <CheckBox
                checked={selectedIds.length === data.length}
                isIndeterminate={
                  selectedIds.length > 0 && selectedIds.length < data.length
                }
                onChange={handleSelectAll}
                label={`${selectedIds.length} selecionados de ${data.length}`}
                tabIndex={selectedIds.length > 0 ? 0 : -1}
              />
            </div>
            <div
              className="d-flex gap-4 justify-content-end"
              style={{ float: "right" }}
            >
              <Button
                onClick={() => setSelectedIds([])}
                iconLeft="playlist_remove"
                size="small"
                variant="tertiary"
                tabIndex={selectedIds.length > 0 ? 0 : -1}
              >
                Remover seleção
              </Button>
              {typeof onActionSelection === "function"
                ? onActionSelection(selectedIds)
                : onActionSelection}
            </div>
          </div>
        </div>
      )}

      {error ? (
        <div className="d-flex justify-content-center py-5">
          <EmptyState variant="error" />
        </div>
      ) : loading ? (
        <div className="d-flex justify-content-center py-5">
          <Loader size="large" />
        </div>
      ) : data.length == 0 ? (
        <EmptyState />
      ) : (
        <table className="w-100">
          <thead>
            <tr>
              {isChecked && (
                <th className="td-checkbox">
                  <div className="field-check">
                    <CheckBox
                      checked={selectedIds.length === data.length}
                      isIndeterminate={
                        selectedIds.length > 0 &&
                        selectedIds.length < data.length
                      }
                      onChange={handleSelectAll}
                    />
                  </div>
                </th>
              )}
              {columns.map(({ key, header, align, classes, style }) => (
                <th
                  key={key}
                  className={`text-${align} ${classes}`}
                  style={style}
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr key={row.id}>
                {isChecked && (
                  <td className="td-checkbox">
                    <div className="field-check">
                      <CheckBox
                        checked={selectedIds.includes(row.id)}
                        onChange={() => handleSelect(row.id)}
                      />
                    </div>
                  </td>
                )}
                {columns.map(({ key, render, align, classes, style }) => (
                  <td
                    key={key}
                    className={`text-${align} ${classes}`}
                    style={style}
                  >
                    {render ? render(row[key], row, selectedIds) : row[key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};
