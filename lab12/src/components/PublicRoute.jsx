import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { getStoredAuthEmail } from "../context/AuthContext";

const PublicRoute = () => {
  const storedEmail = getStoredAuthEmail();

  if (storedEmail) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default PublicRoute;
