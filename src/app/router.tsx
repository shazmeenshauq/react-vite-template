import { lazy } from 'react';
import { createBrowserRouter, Navigate, useRouteError } from 'react-router-dom';
import { ROUTES } from '../constants/enums/routes';

const Landing = lazy(() => import('../pages/Landing'));

function ErrorBoundary() {
  const error = useRouteError() as Error & { name?: string };
  if (error?.name === 'ChunkLoadError') return <div>Error loading chunk</div>;
  return <div>Something went wrong</div>;
}

const routes = createBrowserRouter([
  {
    path: '/',
    element: <Landing />,
    errorElement: <ErrorBoundary />,
  },
  {
    path: ROUTES.NOT_FOUND,
    element: <div>Page Not Found</div>,
    errorElement: <ErrorBoundary />,
  },
  {
    path: '*',
    element: <Navigate to={ROUTES.NOT_FOUND} replace />,
  },
]);

export default routes;
