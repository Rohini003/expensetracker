import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';
import ChartView from './ChartView';
import api from '../api/api';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const { items } = useSelector(s => s.transactions);
  const navigate = useNavigate();

  // ✅ Logout function
  const handleLogout = () => {
    localStorage.removeItem("token"); // remove stored JWT
    navigate("/login"); // redirect to login page
  };

  const summary = useMemo(() => {
    let income = 0, expense = 0, byCategory = {};
    (items || []).forEach(t => {
      if (t.type === 'income') income += t.amount;
      else expense += t.amount;
      byCategory[t.category] = (byCategory[t.category] || 0) + t.amount;
    });
    return { income, expense, byCategory };
  }, [items]);

  const chartData = Object.entries(summary.byCategory).map(([name, value]) => ({ name, value }));

  return (
    <div className="bg-white p-4 rounded shadow">
      {/* 🔹 Logout button */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Summary</h2>
        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white py-1 px-3 rounded-md"
        >
          Logout
        </button>
      </div>

      <div className="mb-3">
        <div className="flex justify-between">
          <div>Income</div>
          <div className="text-green-600 font-bold">₹{summary.income}</div>
        </div>
        <div className="flex justify-between">
          <div>Expense</div>
          <div className="text-red-600 font-bold">₹{summary.expense}</div>
        </div>
        <div className="flex justify-between border-t mt-2 pt-2">
          <div>Balance</div>
          <div className="font-bold">₹{summary.income - summary.expense}</div>
        </div>
      </div>

      <h3 className="text-md font-medium mb-2">By Category</h3>
      <ChartView data={chartData} />
    </div>
  );
}