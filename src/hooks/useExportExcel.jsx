import { useState, useCallback } from "react";
import * as XLSX from "xlsx-js-style";

/**
 * useExportExcel
 *
 * @param {Object} options
 * @param {Array<{ label: string, key: string, width?: number }>} options.columns
 *   Define as colunas: label = cabeçalho no Excel, key = chave no objeto de dados, width = largura da coluna (wch)
 * @param {string} [options.sheetName="Planilha1"] - Nome da aba no Excel
 * @param {string} [options.fileName="export.xlsx"] - Nome do arquivo gerado
 * @param {Object} [options.headerStyle] - Estilo customizado para o cabeçalho (xlsx-js-style)
 *
 * @returns {{ exportToExcel: (data: Array<Object>) => void, exported: boolean }}
 *
 * @example
 * const { exportToExcel, exported } = useExportExcel({
 *   columns: [
 *     { label: "Nome", key: "nome", width: 32 },
 *     { label: "E-mail", key: "email", width: 36 },
 *   ],
 *   fileName: "usuarios.xlsx",
 *   sheetName: "Usuários",
 * });
 *
 * <button onClick={() => exportToExcel(data)}>
 *   {exported ? "Exportado!" : "Exportar Excel"}
 * </button>
 */
export function useExportExcel({
  columns,
  sheetName = "Planilha1",
  fileName = "export.xlsx",
  headerStyle,
} = {}) {
  const [exported, setExported] = useState(false);

  const defaultHeaderStyle = {
    font: { bold: true, sz: 11 },
    alignment: { horizontal: "left" },
  };

  const exportToExcel = useCallback(
    (data) => {
      const resolvedStyle = headerStyle ?? defaultHeaderStyle;

      const ws = {};
      const range = {
        s: { c: 0, r: 0 },
        e: { c: columns.length - 1, r: data.length },
      };
      ws["!ref"] = XLSX.utils.encode_range(range);

      columns.forEach(({ label }, c) => {
        ws[XLSX.utils.encode_cell({ r: 0, c })] = {
          v: label,
          t: "s",
          s: resolvedStyle,
        };
      });

      data.forEach((row, r) => {
        columns.forEach(({ key }, c) => {
          const value = row[key] ?? "";
          ws[XLSX.utils.encode_cell({ r: r + 1, c })] = {
            v: value,
            t: typeof value === "number" ? "n" : "s",
          };
        });
      });

      ws["!cols"] = columns.map(({ label, key, width }) => {
        if (width) return { wch: width };
        const maxLen = data.reduce((max, row) => {
          const val = row[key] != null ? String(row[key]) : "";
          return Math.max(max, val.length);
        }, label.length);
        return { wch: maxLen + 2 };
      });

      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, sheetName);
      XLSX.writeFile(wb, fileName);

      setExported(true);
      setTimeout(() => setExported(false), 2000);
    },
    [columns, sheetName, fileName, headerStyle],
  );

  return { exportToExcel, exported };
}
