import axios from "axios";

const api = axios.create({
  baseURL: "https://superlative-croissant-addcc4.netlify.app/api",
});

export async function getUsers(filter) {
  const response = await api.get("/users", {
    params: filter,
  });
  return response.data;
}

export async function getAllUsers() {
  try {
    const response = await api.get("/users/todos");
    return response;
  } catch (error) {
    console.error("Erro ao buscar todos os usuários:", error);
    throw error;
  }
}

export async function getContracts() {
  const response = await api.get("/contratos/todos");
  return response.data;
}

export async function getStatus() {
  const response = await api.get("/status");
  return response.data;
}

export async function getRoles() {
  const response = await api.get("/roles");
  return response.data;
}

export async function getUserTypes() {
  const response = await api.get("/userTypes");
  return response.data;
}

export async function builkStatus({ ids, status }) {
  const response = await api.patch(`/users/status`, { ids, status });
  return response.data;
}

export async function toogleStatus({ id, status }) {
  const response = await api.patch(`/users/${id}/status`, { status });
  return response.data;
}
