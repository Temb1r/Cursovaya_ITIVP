// src/pages/Employees/EmployeeList.jsx
import { useState, useEffect } from "react";
import { useAuth } from "../../hooks/useAuth";
import { fetchEmployees, deleteEmployee } from "../../api/employees";
import EmployeeForm from "./Employee";
import { Link, useNavigate } from "react-router-dom";

export default function EmployeeList() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);

  useEffect(() => {
    if (!user?.roles?.includes("admin")) {
      navigate("/dashboard");
      return;
    }
    loadEmployees();
  }, [user, navigate]);

  const loadEmployees = async () => {
    try {
      const data = await fetchEmployees();
      setEmployees(data);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Удалить сотрудника? Это действие нельзя отменить.")) {
      try {
        await deleteEmployee(id);
        loadEmployees();
        // eslint-disable-next-line no-unused-vars
      } catch (err) {
        alert("Невозможно удалить: сотрудник участвовал в операциях.");
      }
    }
  };

  const handleSaved = () => {
    setEditingEmployee(null);
    setShowCreateForm(false);
    loadEmployees();
  };

  if (loading) return <div className="p-6">Загрузка сотрудников...</div>;

  return (
    <div className="w-full p-4 sm:p-6 bg-gray-50 min-h-screen">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-black">
          Управление сотрудниками
        </h1>
        <button
          onClick={() => setShowCreateForm(true)}
          className="mt-3 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          + Добавить сотрудника
        </button>
      </div>

      {/* Форма создания/редактирования */}
      {showCreateForm && (
        <div className="mb-8">
          <EmployeeForm
            onSaved={handleSaved}
            onCancel={() => setShowCreateForm(false)}
          />
        </div>
      )}
      {editingEmployee && (
        <div className="mb-8">
          <EmployeeForm
            employee={editingEmployee}
            onSaved={handleSaved}
            onCancel={() => setEditingEmployee(null)}
          />
        </div>
      )}

      {/* Список сотрудников */}
      <div className="w-full bg-white shadow rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="px-4 py-3 text-black">Логин</th>
              <th className="px-4 py-3 text-black">Имя</th>
              <th className="px-4 py-3 text-black">Email</th>
              <th className="px-4 py-3 text-black">Роли</th>
              <th className="px-4 py-3 text-black">Действия</th>
            </tr>
          </thead>
          <tbody>
            {employees?.length === 0 ? (
              <tr>
                <td colSpan="5" className="px-4 py-6 text-center text-gray-500">
                  Нет сотрудников
                </td>
              </tr>
            ) : (
              employees.map((emp) => (
                <tr key={emp?.id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-3 text-black font-medium">
                    {emp?.username}
                  </td>
                  <td className="px-4 py-3 text-black">
                    {emp?.first_name} {emp?.last_name}
                  </td>
                  <td className="px-4 py-3 text-black">{emp?.email || "—"}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {
                        !emp.roles.map((r) => (
                          <span
                            key={!r}
                            className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded"
                          >
                            {!r}
                          </span>
                        ))
                      }
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => setEditingEmployee(emp)}
                      className="text-blue-600 hover:underline mr-3"
                    >
                      Редактировать
                    </button>
                    <button
                      onClick={() => handleDelete(emp?.id)}
                      className="text-red-600 hover:underline"
                    >
                      Удалить
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
