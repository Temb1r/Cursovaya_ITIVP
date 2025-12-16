// src/pages/Stock/StockDashboard.jsx
import { useAuth } from "../../hooks/useAuth";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AddStockForm from "./AddStockForm";
import StockTable from "./StockTable";

export default function StockDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (
      !user ||
      (!user.roles?.includes("manager") && !user.roles.includes("admin"))
    ) {
      navigate("/dashboard");
    }
  }, [user, navigate]);

  const handleStockAdded = () => {
    // Можно добавить уведомление или обновление таблицы
  };

  return (
    <div className="min-w-screen p-6 bg-gray-50 min-h-screen">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-black">Управление складом</h1>
        <p className="text-gray-600">
          Остатки, приёмка и контроль сроков годности
        </p>
      </div>

      <AddStockForm onStockAdded={handleStockAdded} />
      <StockTable />
    </div>
  );
}
