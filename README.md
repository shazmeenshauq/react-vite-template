# Vite React TypeScript Template

This project is a scalable and modular React application built with Vite and TypeScript. It uses a well-organized folder structure to ensure maintainability and ease of development, featuring Tailwind CSS for styling, RTK Query for data fetching, and full TypeScript type safety.

---

## Table of Contents

- [Getting Started](#getting-started)
- [Folder Structure](#folder-structure)
- [Features](#features)
- [Theming](#theming)
- [Scripts](#scripts)
- [Technologies Used](#technologies-used)

---

## Getting Started

To run the project locally, follow these steps:

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd <project-directory>
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

---

## Folder Structure

Most of the code lives in the `src` folder and looks something like this:

```sh
src
|
+-- app               # application layer containing:
|   |
|   +-- router.tsx    # application router configuration
|   +-- index.tsx     # main application component
|   +-- provider.tsx  # application provider with global providers (Redux, Theme, Suspense)
|
+-- assets            # static files such as images, fonts, etc.
|
+-- components        # shared components used across the entire application
|
+-- constants         # global constants and enums
|
+-- features          # feature-based modules (each feature contains its own components, hooks, utils)
|
+-- hooks             # shared hooks used across the entire application
|
+-- pages             # application routes/pages
|
+-- store             # RTK Query API slices and store configuration
|   |
|   +-- features/     # feature-specific API slices (userApi.ts, productApi.ts, etc.)
|   +-- baseQuery.ts  # shared base query configuration
|   +-- index.ts      # Redux store configuration
|
+-- theme             # theming configuration (theme provider, CSS variables, theme files)
|
+-- types             # TypeScript type definitions and interfaces
|
+-- utils             # shared utility functions
```

---

## Features

To ensure scalability and maintainability, it's best to organize the majority of the code within feature-specific folders. Each feature folder should contain all code related to that particular feature, keeping it isolated from shared components. This structure prevents mixing feature-related logic with common code, making it easier to manage and maintain the codebase.

A feature may have the following folder structure:

```sh
src/features/some-feature
|
+-- assets      # assets folder can contain all the static files for a specific feature
|
+-- components  # components scoped to a specific feature
|
+-- hooks       # hooks scoped to a specific feature
|
+-- utils       # utility functions for a specific feature
```

**NOTE:** Not every feature requires all of these folders. Only include the ones that are essential for the specific feature, keeping the structure lean and relevant to the feature's needs.

By adhering to these practices, you ensure that your codebase remains well-organized, scalable, and maintainable. This structure will enable you and your team to collaborate more efficiently, streamline development processes, and effectively manage the project as it grows.

---

## Theming

This project supports multiple themes using CSS variables and Tailwind CSS. The theme system is designed to be easily extensible.

### Available Themes

- **Light** (default)
- **Dark**
- **Green**
- **Blue**

### Adding a New Theme

1. Create a new CSS file in `src/theme/` (e.g., `purple.css`)
2. Define CSS variables for your theme:
   ```css
   .theme-purple {
     --background: #1a0033;
     --foreground: #ffffff;
     --primary: #9333ea;
     /* ... other variables */
   }
   ```
3. Import the CSS file in `src/index.css`
4. Add theme metadata to `src/theme/themes.js`

### Using CSS Variables in Components

Use Tailwind's CSS variable syntax throughout your components:

```jsx
<div className="bg-(--background) text-(--foreground)">
  <button className="bg-(--primary) hover:bg-(--primary-hover)">
    Click me
  </button>
</div>
```

For more details, see [THEME_GUIDE.md](./THEME_GUIDE.md).

---

## TypeScript Features

This project is fully typed with TypeScript, providing:

### Type Safety Benefits

- **Compile-time error detection** - Catch bugs before runtime
- **IntelliSense & Autocomplete** - Enhanced IDE support with type hints
- **Refactoring confidence** - Safe renaming and restructuring across the codebase
- **Self-documenting code** - Types serve as inline documentation

### Key TypeScript Configurations

- **Strict mode enabled** - Maximum type safety with strict type checking
- **Path aliases** - Clean imports using `@/` prefix for all src files
- **Comprehensive API types** - All API endpoints fully typed with request/response interfaces
- **Component props validation** - Replace PropTypes with TypeScript interfaces

### Type Definition Structure

All shared types are organized in `src/types/`:

- `api.ts` - API request/response types, DTOs, and pagination interfaces

### Example Typed Component

```typescript
import React from 'react';

interface ButtonProps {
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  onClick,
  children
}) => {
  return (
    <button onClick={onClick} className={`btn-${variant} btn-${size}`}>
      {children}
    </button>
  );
};
```

For migration details, see [TYPESCRIPT_MIGRATION.md](./TYPESCRIPT_MIGRATION.md).

---

## Scripts

```sh
npm run dev        # Run the app in development mode
npm run build      # Build the app for production (includes TypeScript compilation)
npm run preview    # Preview the production build
npm run type-check # Run TypeScript type checking without building
npm run format     # Format the code with Prettier
npm run lint       # Lint the code with ESLint
```

---

## Technologies Used

- **React 18** - UI library
- **TypeScript 5.9+** - Type safety and better developer experience
- **Vite** - Build tool and dev server
- **Tailwind CSS v4** - Utility-first CSS framework for styling
- **Redux Toolkit** - State management with full TypeScript support
- **RTK Query** - Data fetching and caching with typed endpoints
- **React Router v7** - Client-side routing
- **React Hook Form** - Form state management
- **Yup** - Form validation schema
- **Ant Design** - UI component library
- **ESLint & Prettier** - Code quality and formatting
- **typescript-eslint** - TypeScript-specific linting rules
- **Husky & lint-staged** - Git hooks for pre-commit checks

---

## API Structure

This project uses RTK Query for data fetching. Each module has its own API slice in `src/store/features/`.

### Example: Adding a New API Module

1. Define types in `src/types/api.ts`:

   ```typescript
   export interface Order {
     id: number;
     customerId: number;
     total: number;
     status: 'pending' | 'completed' | 'cancelled';
     createdAt: string;
   }

   export interface OrderResponse {
     data: Order[];
     meta: Pagination;
   }
   ```

2. Create a new file in `src/store/features/` (e.g., `orderApi.ts`):

   ```typescript
   import { createApi } from '@reduxjs/toolkit/query/react';
   import { baseQuery } from '../baseQuery';
   import type { Order, OrderResponse } from '@/types/api';

   export const orderApi = createApi({
     reducerPath: 'orderApi',
     baseQuery,
     tagTypes: ['Orders'],
     endpoints: (builder) => ({
       getOrders: builder.query<OrderResponse, void>({
         query: () => '/orders',
         providesTags: ['Orders'],
       }),
     }),
   });

   export const { useGetOrdersQuery } = orderApi;
   ```

3. Add the API slice to the store in `src/store/index.ts`:

   ```typescript
   import { orderApi } from './features/orderApi';

   export const store = configureStore({
     reducer: {
       [orderApi.reducerPath]: orderApi.reducer,
       // ... other reducers
     },
     middleware: (getDefaultMiddleware) =>
       getDefaultMiddleware().concat(orderApi.middleware),
   });
   ```

4. Use the generated hooks in your components:

   ```typescript
   import { useGetOrdersQuery } from '@/store/features/orderApi';

   const { data, isLoading, error } = useGetOrdersQuery();
   // TypeScript knows: data is OrderResponse | undefined
   // Full autocomplete and type checking available
   ```
