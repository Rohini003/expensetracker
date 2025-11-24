import axios from 'axios';

// Base URL (from .env or localhost)
const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

// 🔐 Helper to attach Authorization header
const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    headers: {
      Authorization: token ? `Bearer ${token}` : '',
    },
  };
};
console.log("Token being sent:", localStorage.getItem("token"));


// 📦 Fetch all transactions (with filters)
export const fetchTransactionsApi = async (params = {}) => {
  const res = await axios.get(`${API_BASE}/transactions`, {
    ...getAuthHeaders(),
    params,
  });
  return res.data;
};

// ➕ Create new transaction
export const createTransactionApi = async (payload) => {
  const res = await axios.post(`${API_BASE}/transactions`, payload, getAuthHeaders());
  return res.data;
};

//  Update transaction
export const updateTransactionApi = async (id, payload) => {
  const res = await axios.put(`${API_BASE}/transactions/${id}`, payload, getAuthHeaders());
  return res.data;
};

//  Delete transaction
export const deleteTransactionApi = async (id) => {
  const res = await axios.delete(`${API_BASE}/transactions/${id}`, getAuthHeaders());
  return res.data;
};
