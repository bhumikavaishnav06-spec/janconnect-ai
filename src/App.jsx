import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import MainApp from "./MainApp";
import AdminDashboard from "./pages/AdminDashboard";
import { useState } from "react";

export default function App() {
  const [userRole, setUserRole] = useState(
    localStorage.getItem("role")
  );

  const logout = () => {
    localStorage.clear();
    setUserRole(null);
  };

  return (
    <Routes>
      <Route path="/login" element={<Login setUserRole={setUserRole} />} />

      <Route
        path="/"
        element={
          userRole === "admin" ? (
            <AdminDashboard onLogout={logout} />
          ) : userRole === "citizen" ? (
            <MainApp onLogout={logout} />
          ) : (
            <Navigate to="/login" />
          )
        }
      />
    </Routes>
  );
}
