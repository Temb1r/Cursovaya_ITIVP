// src/pages/Reports/TopMedicinesReport.jsx
import { useEffect, useState } from "react";
import { fetchTopMedicines, exportToCSV } from "../../api/reports";

export default function TopMedicinesReport() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);
    fetchTopMedicines()
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  const handleExport = () => {
    exportToCSV(data, `топ_лекарств_${new Date().toISOString().slice(0, 10)}`);
  };

  return (
    <div className="w-full bg-white shadow rounded-lg p-6 mb-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold text-black">
          ТОП-10 лекарств по продажам
        </h3>
        <button
          onClick={handleExport}
          disabled={data.length === 0}
          className="px-3 py-1.5 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50 text-sm"
        >
          Экспорт CSV
        </button>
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
                <th className="px-4 py-2 text-black">Место</th>
                <th className="px-4 py-2 text-black">Название</th>
                <th className="px-4 py-2 text-black">МНН</th>
                <th className="px-4 py-2 text-black">Продано (упаковок)</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row, i) => (
                <tr key={i} className="border-t">
                  <td className="px-4 py-2 text-black font-medium">{i + 1}</td>
                  <td className="px-4 py-2 text-black">{row.name}</td>
                  <td className="px-4 py-2 text-black">{row.inn}</td>
                  <td className="px-4 py-2 text-black">{row.total_sold}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
