import React from 'react';
import RootProvider from './provider';
import { RouterProvider } from 'react-router-dom';
import routes from './router';

const App = () => {
  return (
    <RootProvider>
      <RouterProvider router={routes} />
    </RootProvider>
  );
};

export default App;
