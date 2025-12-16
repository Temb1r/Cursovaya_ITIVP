// src/api/stock.js
import client from "./client";

export const fetchStock = () => client.get("/v1/stock").then((res) => res.data);
export const fetchSuppliers = () =>
  client.get("/v1/suppliers").then((res) => res.data);
export const fetchMedicines = () =>
  client.get("/v1/medicines").then((res) => res.data);
export const addStock = (data) =>
  client.post("/v1/stock", data).then((res) => res.data);
