import { useEffect } from "react";
import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Routes, Route } from "react-router-dom";
import Dashboard from "./screens/Dashboard";
import Goals from "./screens/Goals";
import NetworkScreen from "./screens/Network";
import Calendar from "./screens/Calendar";
import Analytics from "./screens/Analytics";
import Settings from "./screens/Settings";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import NotFound from "./pages/NotFound";
import PrivateRoute from "./components/PrivateRoute";
import { useStore } from "./store/useStore";
import { useAuthStore } from "./store/useAuthStore";

const App = () => {
  const resetDailyGoals = useStore((state) => state.resetDailyGoals);
  const initializeAuth = useAuthStore((state) => state.initializeAuth);

  useEffect(() => {
    resetDailyGoals();
    // Initialize Firebase authentication
    const unsubscribe = initializeAuth();
    return () => unsubscribe();
  }, [resetDailyGoals, initializeAuth]);

  return (
    <>
      <Toaster />
      <Sonner />
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />

        {/* Protected Routes */}
        <Route
          path="/"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/goals"
          element={
            <PrivateRoute>
              <Goals />
            </PrivateRoute>
          }
        />
        <Route
          path="/network"
          element={
            <PrivateRoute>
              <NetworkScreen />
            </PrivateRoute>
          }
        />
        <Route
          path="/calendar"
          element={
            <PrivateRoute>
              <Calendar />
            </PrivateRoute>
          }
        />
        <Route
          path="/analytics"
          element={
            <PrivateRoute>
              <Analytics />
            </PrivateRoute>
          }
        />
        <Route
          path="/settings"
          element={
            <PrivateRoute>
              <Settings />
            </PrivateRoute>
          }
        />

        {/* 404 Route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
};

export default App;
