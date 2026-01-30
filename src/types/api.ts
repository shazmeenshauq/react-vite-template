import { Pagination } from '@constants/globals';

// User types
export interface User {
  id: string | number;
  name: string;
  email: string;
  username?: string;
  phone?: string;
  website?: string;
}

export interface UserResponse {
  data: User[];
  meta: Pagination;
}

export interface SingleUserResponse {
  data: User;
}

export interface CreateUserDto {
  name: string;
  email: string;
  username?: string;
  phone?: string;
}

export interface UpdateUserDto extends Partial<CreateUserDto> {
  id: string | number;
}

// Product types
export interface Product {
  id: string | number;
  name: string;
  price: number;
  description?: string;
  category?: string;
  image?: string;
}

export interface ProductResponse {
  data: Product[];
  meta: Pagination;
}

export interface SingleProductResponse {
  data: Product;
}

export interface CreateProductDto {
  name: string;
  price: number;
  description?: string;
  category?: string;
  image?: string;
}

export interface UpdateProductDto extends Partial<CreateProductDto> {
  id: string | number;
}

// Query params
export interface PaginationParams {
  page?: number;
  pageSize?: number;
}
