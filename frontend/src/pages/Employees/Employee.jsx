// src/pages/Employees/EmployeeForm.jsx
import { useState, useEffect } from "react";
import { createEmployee, updateEmployee } from "../../api/employees";

export default function EmployeeForm({
  employee: initialEmployee,
  onSaved,
  onCancel,
}) {
  const isEditing = !!initialEmployee;
  const [formData, setFormData] = useState({
    username: "",
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    address: "",
    password: "",
    roles: [],
  });
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isEditing) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFormData({
        username: initialEmployee.username || "",
        first_name: initialEmployee.first_name || "",
        last_name: initialEmployee.last_name || "",
        email: initialEmployee.email || "",
        phone: initialEmployee.phone || "",
        address: initialEmployee.address || "",
        password: "", // не заполняем при редактировании
        roles: initialEmployee.roles || [],
      });
    }
  }, [initialEmployee]);

  useEffect(() => {
    // Загружаем список ролей (можно захардкодить)
    const staticRoles = ["admin", "manager", "pharmacist", "cashier"];
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setRoles(staticRoles);
  }, []);

  const handleChange = (e) => {
    const { name, value, checked } = e.target;
    if (name === "roles") {
      const newRoles = [...formData.roles];
      if (checked) {
        newRoles.push(value);
      } else {
        const index = newRoles.indexOf(value);
        if (index > -1) newRoles.splice(index, 1);
      }
      setFormData((prev) => ({ ...prev, roles: newRoles }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const data = { ...formData };
      if (!isEditing && !data.password) {
        setError("Пароль обязателен при создании");
        setLoading(false);
        return;
      }
      if (isEditing) delete data.password; // пароль не обновляется здесь

      if (isEditing) {
        await updateEmployee(initialEmployee.id, data);
      } else {
        await createEmployee(data);
      }
      onSaved();
      // eslint-disable-next-line no-unused-vars
    } catch (err) {
      setError("Ошибка сохранения сотрудника");
      setLoading(false);
    }
  };

  return (
    <div className="w-full bg-white shadow rounded-lg p-6">
      <h2 className="text-xl font-bold text-black mb-4">
        {isEditing ? "Редактировать сотрудника" : "Добавить сотрудника"}
      </h2>

      {error && (
        <div className="mb-4 p-2 bg-red-50 text-red-700 rounded">{error}</div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            name="username"
            placeholder="Логин *"
            value={formData.username}
            onChange={handleChange}
            className="px-3 py-2 border border-gray-300 rounded text-black"
            required
          />
          <input
            name="first_name"
            placeholder="Имя *"
            value={formData.first_name}
            onChange={handleChange}
            className="px-3 py-2 border border-gray-300 rounded text-black"
            required
          />
          <input
            name="last_name"
            placeholder="Фамилия"
            value={formData.last_name}
            onChange={handleChange}
            className="px-3 py-2 border border-gray-300 rounded text-black"
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="px-3 py-2 border border-gray-300 rounded text-black"
          />
          <input
            name="phone"
            placeholder="Телефон"
            value={formData.phone}
            onChange={handleChange}
            className="px-3 py-2 border border-gray-300 rounded text-black"
          />
          <input
            name="address"
            placeholder="Адрес"
            value={formData.address}
            onChange={handleChange}
            className="px-3 py-2 border border-gray-300 rounded text-black"
          />
          {!isEditing && (
            <input
              name="password"
              type="password"
              placeholder="Пароль *"
              value={formData.password}
              onChange={handleChange}
              className="px-3 py-2 border border-gray-300 rounded text-black"
              required
            />
          )}
        </div>

        {/* Роли */}
        <div>
          <p className="text-sm font-medium text-black mb-2">Роли</p>
          <div className="flex flex-wrap gap-2">
            {roles?.map((role) => (
              <label key={role} className="inline-flex items-center">
                <input
                  type="checkbox"
                  name="roles"
                  value={role}
                  checked={formData.roles.includes(role)}
                  onChange={handleChange}
                  className="mr-1"
                />
                <span className="text-sm text-black">{role}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="flex gap-2 pt-2">
          <button
            type="submit"
            disabled={loading}
            className={`px-4 py-2 rounded text-white ${
              loading ? "bg-gray-500" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {loading ? "Сохранение..." : "Сохранить"}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 bg-gray-300 text-black rounded hover:bg-gray-400"
          >
            Отмена
          </button>
        </div>
      </form>
    </div>
  );
}
