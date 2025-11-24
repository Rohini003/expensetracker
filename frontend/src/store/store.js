import { configureStore } from '@reduxjs/toolkit';
import transactionsReducer from '../features/transactions/transactionsSlice';
import authReducer from "../features/auth/authSlice";

export const store = configureStore({
  reducer: {
    transactions: transactionsReducer,
    auth: authReducer,
  }
});
