// src/pages/Reports/ExpiringStockReport.jsx
import { useEffect, useState } from "react";
import { fetchExpiringStock, exportToCSV } from "../../api/reports";
import dayjs from "dayjs";

export default function ExpiringStockReport() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);
    fetchExpiringStock()
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  const handleExport = () => {
    exportToCSV(data, `истекающие_${new Date().toISOString().slice(0, 10)}`);
  };

  return (
    <div className="w-full bg-white shadow rounded-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold text-black">
          Товары с истекающим сроком (≤ 30 дней)
        </h3>
        <button
          onClick={handleExport}
          disabled={data.length === 0}
          className="px-3 py-1.5 bg-orange-600 text-white rounded hover:bg-orange-700 disabled:opacity-50 text-sm"
        >
          Экспорт CSV
        </button>
      </div>

      {loading ? (
        <p>Загрузка...</p>
      ) : data.length === 0 ? (
        <p className="text-gray-500">Нет товаров с истекающим сроком</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="px-4 py-2 text-black">Лекарство</th>
                <th className="px-4 py-2 text-black">Партия</th>
                <th className="px-4 py-2 text-black">Поставщик</th>
                <th className="px-4 py-2 text-black">Остаток</th>
                <th className="px-4 py-2 text-black">Истекает</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row, i) => (
                <tr key={i} className="border-t bg-orange-50">
                  <td className="px-4 py-2 text-black">{row.name}</td>
                  <td className="px-4 py-2 text-black">
                    {row.batch_number || "—"}
                  </td>
                  <td className="px-4 py-2 text-black">{row.supplier}</td>
                  <td className="px-4 py-2 text-black">{row.quantity}</td>
                  <td className="px-4 py-2 text-black font-medium">
                    {dayjs(row.expiry_date).format("DD.MM.YYYY")}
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
