// src/pages/Sales/SaleForm.jsx
import { useState, useEffect } from "react";
import { fetchMedicines } from "../../api/medicine";
import { fetchClients, createClient } from "../../api/clientApi";
import client from "../../api/client";

export default function SaleForm({ cashierId, onSaleCreated }) {
  const [medicines, setMedicines] = useState([]);
  const [clients, setClients] = useState([]);
  const [items, setItems] = useState([{ medicineId: "", quantity: 1 }]);
  const [selectedClientId, setSelectedClientId] = useState("");
  const [newClient, setNewClient] = useState({ first_name: "", phone: "" });
  const [isCreatingClient, setIsCreatingClient] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Загружаем данные
  useEffect(() => {
    fetchMedicines()
      .then(setMedicines)
      .catch(() => setError("Не удалось загрузить лекарства"));
    fetchClients()
      .then(setClients)
      .catch(() => setError("Не удалось загрузить клиентов"));
  }, []);

  const addItem = () => {
    setItems([...items, { medicineId: "", quantity: 1 }]);
  };

  const updateItem = (index, field, value) => {
    const newItems = [...items];
    newItems[index][field] = value;
    setItems(newItems);
  };

  const removeItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const handleCreateClient = async () => {
    if (!newClient.first_name || !newClient.phone) return;
    try {
      const created = await createClient(newClient);
      setClients([...clients, created]);
      setSelectedClientId(created.id);
      setNewClient({ first_name: "", phone: "" });
      setIsCreatingClient(false);
      // eslint-disable-next-line no-unused-vars
    } catch (err) {
      setError("Не удалось создать клиента");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");
    setSuccess("");

    // Валидация
    if (!items.some((i) => i.medicineId)) {
      setError("Добавьте хотя бы одно лекарство");
      setIsSubmitting(false);
      return;
    }

    const validItems = items.filter((i) => i.medicineId && i.quantity > 0);
    if (validItems.length === 0) {
      setError("Заполните все поля лекарств");
      setIsSubmitting(false);
      return;
    }

    const payload = {
      cashier_id: cashierId,
      client_id: selectedClientId || null,
      items: validItems.map((i) => ({
        medicine_id: i.medicineId,
        quantity: i.quantity,
      })),
    };

    try {
      const res = await client.post("/v1/sales", payload);
      setSuccess("Продажа успешно создана!");
      if (onSaleCreated) onSaleCreated(res.data);
      setItems([{ medicineId: "", quantity: 1 }]);
      setSelectedClientId("");
    } catch (err) {
      const msg = err.response?.data?.error || "Ошибка при создании продажи";
      setError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Рассчитываем общую сумму
  const total = items
    .filter((i) => i.medicineId)
    .reduce((sum, item) => {
      const med = medicines.find((m) => m.id == item.medicineId);
      return sum + (med ? med.base_price * item.quantity : 0);
    }, 0);

  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h2 className="text-xl font-bold text-black mb-4">Новая продажа</h2>

      {error && (
        <div className="mb-4 p-3 bg-red-50 text-red-700 rounded">{error}</div>
      )}
      {success && (
        <div className="mb-4 p-3 bg-green-50 text-green-700 rounded">
          {success}
        </div>
      )}

      {/* Выбор клиента */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-black mb-2">
          Клиент (опционально)
        </label>
        <div className="flex gap-2">
          <select
            value={selectedClientId}
            onChange={(e) => setSelectedClientId(e.target.value)}
            className="flex-1 border border-gray-300 rounded px-3 py-2 text-black"
          >
            <option value="">— Не выбран —</option>
            {clients.map((c) => (
              <option key={c.id} value={c.id}>
                {c.first_name} {c.last_name || ""} ({c.phone || "нет телефона"})
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => setIsCreatingClient(!isCreatingClient)}
            className="px-3 py-2 bg-gray-200 hover:bg-gray-300 rounded text-white"
          >
            {isCreatingClient ? "Отмена" : "Новый"}
          </button>
        </div>

        {isCreatingClient && (
          <div className="mt-3 p-3 border border-gray-200 rounded bg-gray-50">
            <h3 className="text-sm font-medium text-black mb-2">
              Создать нового клиента
            </h3>
            <input
              type="text"
              placeholder="Имя"
              value={newClient.first_name}
              onChange={(e) =>
                setNewClient({ ...newClient, first_name: e.target.value })
              }
              className="w-full mb-2 px-3 py-1.5 border border-gray-300 rounded text-black"
            />
            <input
              type="text"
              placeholder="Телефон"
              value={newClient.phone}
              onChange={(e) =>
                setNewClient({ ...newClient, phone: e.target.value })
              }
              className="w-full mb-2 px-3 py-1.5 border border-gray-300 rounded text-black"
            />
            <button
              type="button"
              onClick={handleCreateClient}
              className="px-3 py-1.5 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
            >
              Добавить
            </button>
          </div>
        )}
      </div>

      {/* Товары */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <label className="block text-sm font-medium text-black">
            Лекарства
          </label>
          <button
            type="button"
            onClick={addItem}
            className="text-sm text-blue-600 hover:underline"
          >
            + Добавить
          </button>
        </div>

        <div className="space-y-3">
          {items.map((item, index) => (
            <div key={index} className="flex gap-2 items-end">
              <select
                value={item.medicineId}
                onChange={(e) =>
                  updateItem(index, "medicineId", e.target.value)
                }
                className="flex-1 border border-gray-300 rounded px-3 py-2 text-black"
              >
                <option value="">— Выберите лекарство —</option>
                {medicines.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name} — {m.base_price} руб.
                  </option>
                ))}
              </select>
              <input
                type="number"
                min="1"
                value={item.quantity}
                onChange={(e) =>
                  updateItem(index, "quantity", Number(e.target.value))
                }
                className="w-24 px-3 py-2 border border-gray-300 rounded text-black"
              />
              {items.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeItem(index)}
                  className="px-3 py-2 text-red-600 hover:text-red-800"
                >
                  Удалить
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Итого */}
      <div className="mb-6 p-4 bg-gray-100 rounded">
        <p className="text-lg font-bold text-black">
          Итого: <span className="text-blue-600">{total.toFixed(2)} руб.</span>
        </p>
      </div>

      {/* Кнопка */}
      <button
        type="submit"
        onClick={handleSubmit}
        disabled={isSubmitting}
        className={`w-full py-2.5 px-4 rounded-md font-medium text-white ${
          isSubmitting ? "bg-gray-500" : "bg-green-600 hover:bg-green-700"
        }`}
      >
        {isSubmitting ? "Создание..." : "Оформить продажу"}
      </button>
    </div>
  );
}
