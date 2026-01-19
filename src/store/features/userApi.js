import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../baseQuery';

// User API slice
export const userApi = createApi({
  reducerPath: 'userApi',
  baseQuery,
  tagTypes: ['Users'],
  endpoints: (builder) => ({
    // Get all users
    getUsers: builder.query({
      query: ({ page = 1, pageSize = 10 } = {}) =>
        `/users?page=${page}&per_page=${pageSize}`,
      transformResponse: (response) => ({
        data: response || [],
        meta: {
          page: response?.page || 1,
          per_page: response?.per_page || 10,
          total: response?.total || 0,
          total_pages: response?.total_pages || 0,
        },
      }),
      providesTags: ['Users'],
    }),

    // Get single user
    getUser: builder.query({
      query: (id) => `/users/${id}`,
      transformResponse: (response) => response?.data,
      providesTags: (result, error, id) => [{ type: 'Users', id }],
    }),

    // Add new user
    addUser: builder.mutation({
      query: (userData) => ({
        url: '/users',
        method: 'POST',
        body: userData,
      }),
      invalidatesTags: ['Users'],
    }),

    // Update user
    updateUser: builder.mutation({
      query: ({ id, ...userData }) => ({
        url: `/users/${id}`,
        method: 'PUT',
        body: userData,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Users', id }],
    }),

    // Delete user
    deleteUser: builder.mutation({
      query: (id) => ({
        url: `/users/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Users'],
    }),
  }),
});

// Export hooks for usage in components
export const {
  useGetUsersQuery,
  useGetUserQuery,
  useAddUserMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,
} = userApi;
