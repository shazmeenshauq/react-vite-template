import React from 'react';
import PropTypes from 'prop-types';
import { Provider } from 'react-redux';
import ThemeProvider from '../theme';
import { SuspenseBoundary } from '@components';
import { store } from '@/store';

const RootProvider = ({ children }) => {
  return (
    <Provider store={store}>
      <SuspenseBoundary>
        <ThemeProvider>{children}</ThemeProvider>
      </SuspenseBoundary>
    </Provider>
  );
};
RootProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export default RootProvider;
