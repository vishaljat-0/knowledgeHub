import React from "react";
import { Route, Routes } from "react-router-dom";
import { login, register } from "../features/auth/service/auth.api";
import Login from "../features/auth/pages/Login";
import Register from "../features/auth/pages/Register";
import Dashboard from "../features/dashboard/Dashboard";
import ProtectedRoute from "./ProtectedRoute";

function AppRouter() {
  return (
    <Routes>
      <Route  path='/home' element={<h1>home</h1>} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
       <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      
    </Routes>
  );
}

export default AppRouter;
