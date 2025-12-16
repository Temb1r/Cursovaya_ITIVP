import { useState, useEffect } from "react";
import { fetchMedicines } from "../../api/stock";
import { fetchSuppliers } from "../../api/stock";
import { addStock } from "../../api/stock";

export default function AddStockForm({ onStockAdded }) {
  const [medicines, setMedicines] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [formData, setFormData] = useState({
    medicine_id: "",
    supplier_id: "",
    quantity: 1,
    expiry_date: "",
    batch_number: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchMedicines().then(setMedicines);
    fetchSuppliers().then(setSuppliers);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");
    setSuccess("");

    if (!formData.medicine_id || !formData.quantity || !formData.expiry_date) {
      setError("Заполните обязательные поля");
      setIsSubmitting(false);
      return;
    }

    try {
      await addStock(formData);
      setSuccess("Партия успешно добавлена на склад!");
      setFormData({
        medicine_id: "",
        supplier_id: "",
        quantity: 1,
        expiry_date: "",
        batch_number: "",
      });
      if (onStockAdded) onStockAdded();
      // eslint-disable-next-line no-unused-vars
    } catch (err) {
      setError("Ошибка при добавлении товара");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full bg-white shadow rounded-lg p-6 mb-8">
      <h2 className="text-xl font-bold text-black mb-4">
        Приёмка нового товара
      </h2>

      {error && (
        <div className="mb-4 p-3 bg-red-50 text-red-700 rounded">{error}</div>
      )}
      {success && (
        <div className="mb-4 p-3 bg-green-50 text-green-700 rounded">
          {success}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4"
      >
        <div className="lg:col-span-2">
          <label className="block text-sm font-medium text-black mb-1">
            Лекарство *
          </label>
          <select
            name="medicine_id"
            value={formData.medicine_id}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2.5 text-black"
          >
            <option value="">— Выберите —</option>
            {medicines.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name} ({m.inn})
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-2">
          <label className="block text-sm font-medium text-black mb-1">
            Поставщик
          </label>
          <select
            name="supplier_id"
            value={formData.supplier_id}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2.5 text-black"
          >
            <option value="">— Не указан —</option>
            {suppliers.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-black mb-1">
            Партия
          </label>
          <input
            name="batch_number"
            value={formData.batch_number}
            onChange={handleChange}
            placeholder="№ партии"
            className="w-full border border-gray-300 rounded px-3 py-2.5 text-black"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-black mb-1">
            Количество *
          </label>
          <input
            name="quantity"
            type="number"
            min="1"
            value={formData.quantity}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2.5 text-black"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-black mb-1">
            Срок годности *
          </label>
          <input
            name="expiry_date"
            type="date"
            value={formData.expiry_date}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2.5 text-black"
          />
        </div>

        <div className="lg:col-span-5 pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full py-2.5 px-4 rounded-md font-medium text-white ${
              isSubmitting ? "bg-gray-500" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {isSubmitting ? "Добавление..." : "Добавить на склад"}
          </button>
        </div>
      </form>
    </div>
  );
}
