// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import Login from "./components/Login";
import Register from "./components/Register";
import "./App.css";

export default function App() {
  const token = localStorage.getItem("token");

  return (
    <Router>
      <Routes>
        {/* Default redirect to login */}
        <Route path="/" element={<Navigate to="/login" />} />

        {/* Auth routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected dashboard route */}
        <Route
          path="/Dashboard"
          element={
            token ? (
              <div className="min-h-screen p-6">
                <div className="max-w-5xl mx-auto">
                  <header className="mb-6">
                    <h1 className="text-2xl font-bold">Expense Tracker</h1>
                  </header>

                  <main className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <section className="md:col-span-2">
                      <TransactionForm />
                      <TransactionList />
                    </section>

                    <aside>
                      <Dashboard />
                    </aside>
                  </main>
                </div>
              </div>
            ) : (
              <Navigate to="/login" />
            )
          }
        />
      </Routes>
    </Router>
  );
}
