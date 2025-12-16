// src/pages/Prescriptions/CreatePrescription.jsx
import { useAuth } from "../../hooks/useAuth";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PrescriptionForm from "./PrescriptionForm";

export default function CreatePrescription() {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (
      !user ||
      (!user.roles?.includes("pharmacist") && !user.roles.includes("admin"))
    ) {
      navigate("/dashboard");
    }
  }, [user, navigate]);

  if (!user) return <div className="p-6">Загрузка...</div>;

  return (
    <div className="w-full p-6 bg-gray-50 min-h-screen">
      <PrescriptionForm pharmacistId={user.id} />
    </div>
  );
}
