// src/api/clientApi.js
import client from "./client";

export const fetchClients = () =>
  client.get("/v1/clients").then((res) => res.data);
export const createClient = (data) =>
  client.post("/v1/clients", data).then((res) => res.data);
