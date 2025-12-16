// src/pages/Dashboard.jsx
import { useAuth } from "../hooks/useAuth";
import { Link } from "react-router-dom";

// Конфигурация модулей по ролям
const MODULES = [
  {
    name: "Создать продажу",
    path: "/sales/create",
    roles: ["admin", "cashier"],
    color: "bg-blue-600",
  },
  {
    name: "Создать рецепт",
    path: "/prescriptions/create",
    roles: ["admin", "pharmacist"],
    color: "bg-purple-600",
  },
  {
    name: "Склад",
    path: "/stock",
    roles: ["admin", "manager"],
    color: "bg-green-600",
  },
  {
    name: "Отчёты",
    path: "/reports",
    roles: ["admin", "manager"],
    color: "bg-yellow-500 text-black",
  },
  {
    name: "Сотрудники",
    path: "/employees",
    roles: ["admin"],
    color: "bg-red-600",
  },
];

export default function Dashboard() {
  const { user, loading, logout } = useAuth();
  console.log(user);

  if (loading) {
    return (
      <div className="w-full p-6 flex justify-center items-center min-h-screen">
        <p className="text-black">Загрузка сессии...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="p-6 text-red-600">
        Доступ запрещён. Войдите в систему.
      </div>
    );
  }

  const availableModules = MODULES.filter((module) =>
    module.roles.some((role) => user.roles?.includes(role))
  );

  return (
    <div className="min-w-screen p-4 sm:p-6 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white shadow rounded-lg p-5 sm:p-6 mb-6">
          <h1 className="text-2xl font-bold text-black">Панель управления</h1>
          <p className="mt-1 text-gray-600">
            Здравствуйте,{" "}
            <span className="font-semibold">{user.first_name}</span>!
          </p>
          <p className="text-sm text-gray-500">
            Роли: {user.roles?.join(", ")}
          </p>

          <button
            onClick={logout}
            className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 text-sm"
          >
            Выйти
          </button>
        </div>

        {/* Модули */}
        {availableModules.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {availableModules.map((module, idx) => (
              <Link
                key={idx}
                to={module.path}
                className={`p-5 rounded-lg shadow hover:shadow-md transition ${module.color} text-white`}
              >
                <h3 className="font-bold text-lg">{module.name}</h3>
              </Link>
            ))}
          </div>
        ) : (
          <div className="bg-white shadow rounded-lg p-6 text-center">
            <p className="text-gray-600">У вас нет доступных модулей.</p>
          </div>
        )}
      </div>
    </div>
  );
}
