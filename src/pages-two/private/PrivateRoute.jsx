// src/pages-two/private/PrivateRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";

export default function PrivateRoute({ children }) {
  const user = JSON.parse(localStorage.getItem("loggedUser"));

  if (!user || user.role !== "admin") {
    return <Navigate to="/login" />; // redirige si no es admin
  }

  return children;
}
