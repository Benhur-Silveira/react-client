import axios from "axios";

const api = axios.create({
  baseURL: "https://superlative-croissant-addcc4.netlify.app/api",
});

/**
 * Busca a lista de contratos com suporte a paginação e busca.
 * Requer que o mock server esteja rodando: npm run mock
 *
 * @param {{ page?: number, pageSize?: number, search?: string }} params
 * @returns {Promise<{ contracts: object[], totalItems: number, totalPages: number, page: number, pageSize: number }>}
 */
export async function getListaContratos({
  page = 1,
  pageSize = 5,
  search = "",
} = {}) {
  const response = await api.get("/contratos", {
    params: { page, pageSize, search },
  });
  return response.data;
}
