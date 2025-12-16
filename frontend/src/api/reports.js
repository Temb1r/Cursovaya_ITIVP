// src/api/reports.js
import client from "./client";

export const fetchSalesReport = (period = "day") =>
  client.get(`/v1/reports/sales?period=${period}`).then((res) => res.data);

export const fetchTopMedicines = () =>
  client.get("/v1/reports/top-medicines").then((res) => res.data);

export const fetchExpiringStock = () =>
  client.get("/v1/reports/expiring-stock").then((res) => res.data);

export const exportToCSV = (data, filename) => {
  const csv = data
    .map((row) =>
      Object.values(row)
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(",")
    )
    .join("\n");

  const blob = new Blob(
    [`"${Object.keys(data[0] || {}).join('","')}"\n${csv}`],
    { type: "text/csv" }
  );
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${filename}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};
