import { configureStore } from '@reduxjs/toolkit';
import { userApi } from './features/userApi';
import { productApi } from './features/productApi';

export const store = configureStore({
  reducer: {
    [userApi.reducerPath]: userApi.reducer,
    [productApi.reducerPath]: productApi.reducer,
    // Add more API slices here as needed
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(userApi.middleware)
      .concat(productApi.middleware),
  // Add more API middleware here as needed
  devTools: import.meta.env.MODE !== 'production',
});
