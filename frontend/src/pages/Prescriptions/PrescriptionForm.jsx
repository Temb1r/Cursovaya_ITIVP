// src/pages/Prescriptions/PrescriptionForm.jsx
import { useState, useEffect } from "react";
import { fetchClients } from "../../api/clientApi";
import { fetchMedicines } from "../../api/medicine";
import { createPrescription } from "../../api/prescription";

export default function PrescriptionForm({
  pharmacistId,
  onPrescriptionCreated,
}) {
  const [clients, setClients] = useState([]);
  const [medicines, setMedicines] = useState([]);
  const [selectedClientId, setSelectedClientId] = useState("");
  const [notes, setNotes] = useState("");
  const [items, setItems] = useState([
    { medicineId: "", dosage: "", quantity: 1 },
  ]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchClients()
      .then(setClients)
      .catch(() => setError("Не удалось загрузить клиентов"));
    fetchMedicines()
      .then(setMedicines)
      .catch(() => setError("Не удалось загрузить лекарства"));
  }, []);

  const addItem = () => {
    setItems([...items, { medicineId: "", dosage: "", quantity: 1 }]);
  };

  const updateItem = (index, field, value) => {
    const newItems = [...items];
    newItems[index][field] = value;
    setItems(newItems);
  };

  const removeItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");
    setSuccess("");

    if (!selectedClientId) {
      setError("Выберите клиента");
      setIsSubmitting(false);
      return;
    }

    const validItems = items.filter(
      (i) => i.medicineId && i.dosage.trim() && i.quantity > 0
    );

    if (validItems.length === 0) {
      setError("Добавьте хотя бы одно лекарство с дозировкой и количеством");
      setIsSubmitting(false);
      return;
    }

    const payload = {
      client_id: selectedClientId,
      pharmacist_id: pharmacistId,
      notes: notes.trim() || null,
      items: validItems.map((i) => ({
        medicine_id: i.medicineId,
        dosage: i.dosage,
        quantity: i.quantity,
      })),
    };

    try {
      const res = await createPrescription(payload);
      setSuccess("Рецепт успешно создан!");
      if (onPrescriptionCreated) onPrescriptionCreated(res.data);
      // Сброс формы
      setItems([{ medicineId: "", dosage: "", quantity: 1 }]);
      setSelectedClientId("");
      setNotes("");
    } catch (err) {
      const msg = err.response?.data?.error || "Ошибка при создании рецепта";
      setError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full bg-white shadow rounded-lg p-6">
      <h2 className="text-2xl font-bold text-black mb-6">Создание рецепта</h2>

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
          Клиент *
        </label>
        <select
          value={selectedClientId}
          onChange={(e) => setSelectedClientId(e.target.value)}
          className="w-full border border-gray-300 rounded px-4 py-2.5 text-black focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="">— Выберите клиента —</option>
          {clients.map((c) => (
            <option key={c.id} value={c.id}>
              {c.first_name} {c.last_name || ""} {c.phone ? `— ${c.phone}` : ""}
            </option>
          ))}
        </select>
      </div>

      {/* Примечания */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-black mb-2">
          Примечания (опционально)
        </label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows="2"
          className="w-full border border-gray-300 rounded px-4 py-2.5 text-black focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="Например: выдать только после консультации"
        />
      </div>

      {/* Лекарства в рецепте */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-lg font-semibold text-black">Лекарства *</h3>
          <button
            type="button"
            onClick={addItem}
            className="text-sm text-blue-600 hover:underline font-medium"
          >
            + Добавить лекарство
          </button>
        </div>

        <div className="space-y-4">
          {items.map((item, index) => (
            <div
              key={index}
              className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
            >
              <div className="md:col-span-4">
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Лекарство
                </label>
                <select
                  value={item.medicineId}
                  onChange={(e) =>
                    updateItem(index, "medicineId", e.target.value)
                  }
                  className="w-full border border-gray-300 rounded px-3 py-2 text-black"
                >
                  <option value="">— Выберите —</option>
                  {medicines.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name} ({m.inn})
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-4">
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Дозировка
                </label>
                <input
                  type="text"
                  placeholder="Например: 1 таблетка 2 раза в день"
                  value={item.dosage}
                  onChange={(e) => updateItem(index, "dosage", e.target.value)}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-black"
                />
              </div>

              <div className="md:col-span-3">
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Кол-во (упаковок)
                </label>
                <input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) =>
                    updateItem(index, "quantity", Number(e.target.value))
                  }
                  className="w-full border border-gray-300 rounded px-3 py-2 text-black"
                />
              </div>

              <div className="md:col-span-1">
                {items.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeItem(index)}
                    className="w-full py-2 text-red-600 hover:text-red-800 font-medium"
                  >
                    Удалить
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Кнопка */}
      <button
        onClick={handleSubmit}
        disabled={isSubmitting}
        className={`w-full py-3 px-4 rounded-md font-medium text-white text-lg ${
          isSubmitting ? "bg-gray-500" : "bg-purple-600 hover:bg-purple-700"
        }`}
      >
        {isSubmitting ? "Создание рецепта..." : "Создать рецепт"}
      </button>
    </div>
  );
}
