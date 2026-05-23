/**
 * Skenario pengujian:
 * - LoginPage harus menampilkan field email, password, dan tombol masuk.
 * - LoginPage harus menampilkan pesan error ketika status auth gagal.
 */
import { MemoryRouter } from 'react-router-dom';
import { screen } from '@testing-library/react';

import LoginPage from './LoginPage';
import { renderWithProviders } from '../../test/renderWithProviders';

describe('LoginPage component', () => {
  it('should render login form fields', () => {
    renderWithProviders(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>,
      {
        preloadedState: {
          auth: {
            user: null,
            token: null,
            status: 'idle',
            error: null,
            registerStatus: 'idle',
            registerError: null,
            initializing: false,
          },
        },
      },
    );

    expect(screen.getByLabelText('Email')).toBeInTheDocument();
    expect(screen.getByLabelText('Password')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Masuk' })).toBeInTheDocument();
  });

  it('should render auth error message when login failed', () => {
    renderWithProviders(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>,
      {
        preloadedState: {
          auth: {
            user: null,
            token: null,
            status: 'failed',
            error: 'Email atau password salah',
            registerStatus: 'idle',
            registerError: null,
            initializing: false,
          },
        },
      },
    );

    expect(screen.getByText('Email atau password salah')).toBeInTheDocument();
  });
});
