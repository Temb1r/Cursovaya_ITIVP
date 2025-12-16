// src/api/employees.js
import client from "./client";

export const fetchEmployees = () =>
  client.get("/v1/employees").then((res) => res.data);
export const createEmployee = (data) =>
  client.post("/v1/employees", data).then((res) => res.data);
export const updateEmployee = (id, data) =>
  client.put(`/v1/employees/${id}`, data).then((res) => res.data);
export const deleteEmployee = (id) =>
  client.delete(`/v1/employees/${id}`).then((res) => res.data);
export const fetchRoles = () => client.get("/v1/roles").then((res) => res.data); // ← если есть маршрут /roles
