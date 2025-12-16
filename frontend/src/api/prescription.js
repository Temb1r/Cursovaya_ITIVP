// src/api/prescription.js
import client from "./client";

export const createPrescription = (data) =>
  client.post("/v1/prescriptions", data).then((res) => res.data);
