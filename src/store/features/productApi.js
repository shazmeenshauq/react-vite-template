import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../baseQuery';

// Product API slice
export const productApi = createApi({
  reducerPath: 'productApi',
  baseQuery,
  tagTypes: ['Products'],
  endpoints: (builder) => ({
    // Get all products
    getProducts: builder.query({
      query: ({ page = 1, pageSize = 10 } = {}) =>
        `/products?page=${page}&per_page=${pageSize}`,
      transformResponse: (response) => ({
        data: response?.data || [],
        meta: {
          page: response?.page || 1,
          per_page: response?.per_page || 10,
          total: response?.total || 0,
          total_pages: response?.total_pages || 0,
        },
      }),
      providesTags: ['Products'],
    }),

    // Get single product
    getProduct: builder.query({
      query: (id) => `/products/${id}`,
      transformResponse: (response) => response?.data,
      providesTags: (result, error, id) => [{ type: 'Products', id }],
    }),

    // Add new product
    addProduct: builder.mutation({
      query: (productData) => ({
        url: '/products',
        method: 'POST',
        body: productData,
      }),
      invalidatesTags: ['Products'],
    }),

    // Update product
    updateProduct: builder.mutation({
      query: ({ id, ...productData }) => ({
        url: `/products/${id}`,
        method: 'PUT',
        body: productData,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Products', id }],
    }),

    // Delete product
    deleteProduct: builder.mutation({
      query: (id) => ({
        url: `/products/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Products'],
    }),
  }),
});

// Export hooks for usage in components
export const {
  useGetProductsQuery,
  useGetProductQuery,
  useAddProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = productApi;
