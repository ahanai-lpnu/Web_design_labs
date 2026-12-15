import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { getStoredAuthEmail } from "../context/AuthContext";

const ProtectedRoute = () => {
  const location = useLocation();
  const storedEmail = getStoredAuthEmail();

  if (!storedEmail) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
