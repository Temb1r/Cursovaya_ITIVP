// src/pages/Stock/StockTable.jsx
import { useEffect, useState } from "react";
import { fetchStock, fetchMedicines, fetchSuppliers } from "../../api/stock";
import dayjs from "dayjs"; // для работы с датами

export default function StockTable() {
  const [stockItems, setStockItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const today = dayjs();
  const thirtyDaysLater = today.add(30, "day");

  useEffect(() => {
    Promise.all([fetchStock(), fetchMedicines(), fetchSuppliers()])
      .then(([stock, medicines, suppliers]) => {
        console.log(suppliers);
        const medicineMap = medicines.reduce(
          (acc, m) => ({ ...acc, [m.id]: m }),
          {}
        );
        const supplierMap = suppliers.reduce(
          (acc, s) => ({ ...acc, [s.id]: s }),
          {}
        );

        const enriched = stock.map((item) => ({
          ...item,
          medicine: medicineMap[item.medicine_id],
          supplier: supplierMap[item.supplier_id],
          lowStock: item.quantity <= 5,
          expiringSoon:
            item.expiry_date &&
            dayjs(item.expiry_date).isBefore(thirtyDaysLater),
        }));

        setStockItems(enriched);
        setLoading(false);
      })
      .catch(() => {
        setError("Не удалось загрузить данные склада");
        setLoading(false);
      });
  }, []);

  if (loading)
    return <div className="p-6 text-black">Загрузка остатков...</div>;
  if (error) return <div className="p-6 text-red-700">{error}</div>;

  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-4 py-3 text-left text-black font-medium">
              Лекарство
            </th>
            <th className="border px-4 py-3 text-left text-black font-medium">
              Производитель
            </th>
            <th className="border px-4 py-3 text-left text-black font-medium">
              Поставщик
            </th>
            <th className="border px-4 py-3 text-left text-black font-medium">
              Партия
            </th>
            <th className="border px-4 py-3 text-left text-black font-medium">
              Остаток
            </th>
            <th className="border px-4 py-3 text-left text-black font-medium">
              Срок годности
            </th>
            <th className="border px-4 py-3 text-left text-black font-medium">
              Статус
            </th>
          </tr>
        </thead>
        <tbody>
          {stockItems.length === 0 ? (
            <tr>
              <td colSpan="7" className="px-4 py-6 text-center text-gray-500">
                Нет данных о товарах на складе
              </td>
            </tr>
          ) : (
            stockItems.map((item) => (
              <tr
                key={item.id}
                className={
                  item.lowStock || item.expiringSoon ? "bg-yellow-50" : ""
                }
              >
                <td className="border px-4 py-3 text-black">
                  {item.medicine?.name || "—"}
                </td>
                <td className="border px-4 py-3 text-black">
                  {item.medicine?.manufacturer || "—"}
                </td>
                <td className="border px-4 py-3 text-black">
                  {item.supplier?.name || "—"}
                </td>
                <td className="border px-4 py-3 text-black">
                  {item.batch_number || "—"}
                </td>
                <td
                  className={`border px-4 py-3 font-medium ${
                    item.lowStock ? "text-red-600" : "text-black"
                  }`}
                >
                  {item.quantity}
                </td>
                <td
                  className={`border px-4 py-3 ${
                    item.expiringSoon
                      ? "text-red-600 font-medium"
                      : "text-black"
                  }`}
                >
                  {item.expiry_date
                    ? dayjs(item.expiry_date).format("DD.MM.YYYY")
                    : "—"}
                </td>
                <td className="border px-4 py-3">
                  {item.lowStock && (
                    <span className="inline-block bg-red-100 text-red-800 text-xs px-2 py-1 rounded mr-1">
                      Мало
                    </span>
                  )}
                  {item.expiringSoon && (
                    <span className="inline-block bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded">
                      Ск. истекает
                    </span>
                  )}
                  {!item.lowStock && !item.expiringSoon && (
                    <span className="text-gray-500 text-sm">В норме</span>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
