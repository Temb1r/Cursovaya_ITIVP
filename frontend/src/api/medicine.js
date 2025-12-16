// src/api/medicine.js
import client from "./client";

export const fetchMedicines = () =>
  client.get("/v1/medicines").then((res) => res.data);
