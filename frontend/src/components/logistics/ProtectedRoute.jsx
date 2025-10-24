import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token"); // Check if token exists
  if (!token) {
    // If no token, redirect to login page
    return <Navigate to="/" replace />;
  }
  return children; // If token exists, render the child component
}
