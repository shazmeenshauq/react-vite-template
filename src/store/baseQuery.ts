import { fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// Shared base query configuration
export const baseQuery = fetchBaseQuery({
  baseUrl:
    import.meta.env.VITE_API_BASE_URL || 'https://jsonplaceholder.typicode.com',
  prepareHeaders: (headers) => {
    // Add auth token if available
    const token = localStorage.getItem('token');
    if (token) {
      headers.set('authorization', `Bearer ${token}`);
    }
    return headers;
  },
});
