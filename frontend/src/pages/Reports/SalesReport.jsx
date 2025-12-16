// src/pages/Reports/SalesReport.jsx
import { useState, useEffect } from "react";
import { fetchSalesReport, exportToCSV } from "../../api/reports";

export default function SalesReport() {
  const [data, setData] = useState([]);
  const [period, setPeriod] = useState("day");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadReport();
  }, [period]);

  const loadReport = async () => {
    setLoading(true);
    try {
      const res = await fetchSalesReport(period);
      setData(res);
    } finally {
      setLoading(false);
    }
  };

  const handleExport = () => {
    exportToCSV(
      data,
      `продажи_${period}_${new Date().toISOString().slice(0, 10)}`
    );
  };

  return (
    <div className="w-full bg-white shadow rounded-lg p-6 mb-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
        <h3 className="text-lg font-bold text-black">Продажи за период</h3>
        <div className="flex gap-2 mt-2 sm:mt-0">
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="border border-gray-300 rounded px-3 py-1.5 text-black"
          >
            <option value="day">День</option>
            <option value="week">Неделя</option>
            <option value="month">Месяц</option>
          </select>
          <button
            onClick={handleExport}
            disabled={data.length === 0}
            className="px-3 py-1.5 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50 text-sm"
          >
            Экспорт CSV
          </button>
        </div>
      </div>

      {loading ? (
        <p>Загрузка...</p>
      ) : data.length === 0 ? (
        <p className="text-gray-500">Нет данных</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="px-4 py-2 text-black">Дата</th>
                <th className="px-4 py-2 text-black">Клиент</th>
                <th className="px-4 py-2 text-black">Лекарство</th>
                <th className="px-4 py-2 text-black">Кол-во</th>
                <th className="px-4 py-2 text-black">Цена</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row, i) => (
                <tr key={i} className="border-t">
                  <td className="px-4 py-2 text-black">
                    {new Date(row.sale_date).toLocaleString("ru-RU")}
                  </td>
                  <td className="px-4 py-2 text-black">{row.client_name}</td>
                  <td className="px-4 py-2 text-black">{row.medicine}</td>
                  <td className="px-4 py-2 text-black">{row.quantity}</td>
                  <td className="px-4 py-2 text-black">
                    {row.price_at_sale} ₽
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
