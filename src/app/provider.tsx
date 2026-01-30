import React from 'react';
import { Provider } from 'react-redux';
import ThemeProvider from '../theme';
import { SuspenseBoundary } from '@components';
import { store } from '@/store';

interface RootProviderProps {
  children: React.ReactNode;
}

const RootProvider: React.FC<RootProviderProps> = ({ children }) => {
  return (
    <Provider store={store}>
      <SuspenseBoundary>
        <ThemeProvider>{children}</ThemeProvider>
      </SuspenseBoundary>
    </Provider>
  );
};

export default RootProvider;
