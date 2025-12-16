// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthProvider.jsx";
import { useAuth } from "./hooks/useAuth.js";
import EmployeeList from "./pages/Employees/EmployeeList.jsx";
import CreateSale from "./pages/Sales/CreateSale";
import CreatePrescription from "./pages/Prescriptions/CreatePrescription";
import StockDashboard from "./pages/Stock/StockDashboard";
import ReportsDashboard from "./pages/Reports/ReportsDashboard";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div>Загрузка...</div>;
  if (!user) return <Navigate to="/login" />;
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          // В Routes:
          <Route
            path="/sales/create"
            element={
              <ProtectedRoute>
                <CreateSale />
              </ProtectedRoute>
            }
          />
          <Route
            path="/prescriptions/create"
            element={
              <ProtectedRoute>
                <CreatePrescription />
              </ProtectedRoute>
            }
          />
          <Route
            path="/stock"
            element={
              <ProtectedRoute>
                <StockDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/reports"
            element={
              <ProtectedRoute>
                <ReportsDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/employees"
            element={
              <ProtectedRoute>
                <EmployeeList />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/dashboard" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
