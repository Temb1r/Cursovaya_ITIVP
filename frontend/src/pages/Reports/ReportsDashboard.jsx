import { useAuth } from "../../hooks/useAuth";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import SalesReport from "./SalesReport";
import TopMedicinesReport from "./TopMedicinesReport";
import ExpiringStockReport from "./ExpiringStockReport";

export default function ReportsDashboard() {
  const { user } = useAuth();
  console.log(user);
  const navigate = useNavigate();

  useEffect(() => {
    if (
      !user ||
      (!user.roles?.includes("manager") && !user.roles.includes("admin"))
    ) {
      navigate("/dashboard");
    }
  }, [user, navigate]);

  return (
    <div className="min-w-screen p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold text-black mb-6">
        Автоматизированные отчёты
      </h1>
      <p className="text-gray-600 mb-8">
        Аналитика продаж, популярности и складских остатков
      </p>

      <SalesReport />
      <TopMedicinesReport />
      <ExpiringStockReport />
    </div>
  );
}
