// src/pages/Sales/CreateSale.jsx
import { useAuth } from "../../hooks/useAuth";
import SaleForm from "./SaleForm";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function CreateSale() {
  const { user } = useAuth();
  const navigate = useNavigate();

  // Проверка: есть ли роль кассира или админа
  useEffect(() => {
    if (
      !user ||
      (!user.roles?.includes("cashier") && !user.roles.includes("admin"))
    ) {
      navigate("/dashboard");
    }
  }, [user, navigate]);

  if (!user) return <div>Загрузка...</div>;

  return (
    <div className="m-auto max-w-3xl mx-auto p-4">
      <h1 className="text-2xl font-bold text-black mb-6">Создание продажи</h1>
      <SaleForm cashierId={user.id} />
    </div>
  );
}
