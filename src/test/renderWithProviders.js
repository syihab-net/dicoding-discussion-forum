import { createElement } from 'react';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import { render } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';

import authReducer from '../states/auth/authSlice';
import threadsReducer from '../states/threads/threadsSlice';
import usersReducer from '../states/users/usersSlice';
import { appTheme } from '../ui/theme/theme';

export const createTestStore = (preloadedState = {}) => {
  return configureStore({
    reducer: {
      auth: authReducer,
      threads: threadsReducer,
      users: usersReducer,
    },
    preloadedState,
  });
};

export const renderWithProviders = (ui, { preloadedState = {}, store = createTestStore(preloadedState) } = {}) => {
  const result = render(
    createElement(
      Provider,
      { store },
      createElement(ThemeProvider, { theme: appTheme }, ui),
    ),
  );

  return {
    store,
    ...result,
  };
};
