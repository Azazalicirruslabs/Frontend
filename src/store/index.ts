/* eslint-disable prettier/prettier */
import { configureStore } from '@reduxjs/toolkit';
import {
  persistReducer,
  persistStore,
} from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import authReducer from '@/store/auth/auth.slice';
import dashboardReducer from '@/store/dashboard/slice/dashboard.slice';
import { api } from '@/store/services/api';

/* =========================
   Persist Config
========================= */

const authPersistConfig = {
  key: 'auth',
  storage,
  whitelist: ['token', 'user', 'isAuthenticated'],
};
const dashboardPersistConfig = {
  key: 'dashboard',
  storage,
  whitelist: ['analyzingData', 'evaluation_type'],
};
const persistedAuthReducer = persistReducer(
  authPersistConfig,
  authReducer,
);
const persistedDashboardReducer = persistReducer(
  dashboardPersistConfig,
  dashboardReducer,
);
/* =========================
   Store
========================= */

export const store = configureStore({
  reducer: {
    auth: persistedAuthReducer,
    dashboard: persistedDashboardReducer,
    [api.reducerPath]: api.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // 🔥 redux-persist ke liye
    }).concat(api.middleware),
});

export const persistor = persistStore(store);

/* =========================
   Types
========================= */

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
