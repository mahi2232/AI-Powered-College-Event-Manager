import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ allowedRole, children }) {
  const { userRole, loading } = useAuth();

  console.log("🚨 Checking route access | User:", userRole, " | Allowed:", allowedRole);

  if (loading) {
    return (
      <div className="h-screen flex flex-col items-center justify-center text-center p-4">
        <h2 className="text-xl font-semibold text-gray-700">Checking access...</h2>
      </div>
    );
  }

  // deny access if incorrect user or role
  if (!userRole || userRole !== allowedRole) {
    return (
      <div className="h-screen flex flex-col items-center justify-center text-center p-4">
        <h2 className="text-2xl font-semibold text-red-600">
          🔒 Access Denied
        </h2>
        <p className="text-gray-600 mt-2">
          You must be logged in as <b>{allowedRole}</b> to access this page.
        </p>
        <button
          onClick={() => (window.location.href = "/login")}
          className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
        >
          Go to Login
        </button>
      </div>
    );
  }

  
  return children;
}

export default ProtectedRoute;
