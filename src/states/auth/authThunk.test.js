/**
 * Skenario pengujian:
 * - loginUser harus menyimpan token dan profil user ketika login berhasil.
 * - registerUser harus menyimpan pesan error ketika registrasi gagal.
 */
import { configureStore } from '@reduxjs/toolkit';

import authReducer, { loginUser, registerUser } from './authSlice';

const forumApiMock = vi.hoisted(() => ({
  fetchOwnProfile: vi.fn(),
  loginAccount: vi.fn(),
  registerAccount: vi.fn(),
  setAccessToken: vi.fn(),
}));

vi.mock('../api/forumApi', () => forumApiMock);

const createStore = () => configureStore({ reducer: { auth: authReducer } });

describe('auth thunks', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  it('should populate auth state after successful login', async () => {
    forumApiMock.loginAccount.mockResolvedValue({ token: 'token-login' });
    forumApiMock.fetchOwnProfile.mockResolvedValue({
      user: { id: 'user-1', name: 'Ahmad Sihabudin' },
    });

    const store = createStore();
    const result = await store.dispatch(
      loginUser({ email: 'ahmad@example.com', password: 'rahasia' }),
    );

    expect(loginUser.fulfilled.match(result)).toBe(true);
    expect(forumApiMock.loginAccount).toHaveBeenCalledWith({
      email: 'ahmad@example.com',
      password: 'rahasia',
    });
    expect(forumApiMock.setAccessToken).toHaveBeenCalledWith('token-login');
    expect(localStorage.getItem('forum_access_token')).toBe('token-login');
    expect(store.getState().auth.user).toEqual({
      id: 'user-1',
      name: 'Ahmad Sihabudin',
    });
  });

  it('should store register error after failed registration', async () => {
    forumApiMock.registerAccount.mockRejectedValue(new Error('Email sudah digunakan'));

    const store = createStore();
    const result = await store.dispatch(
      registerUser({
        name: 'Ahmad',
        email: 'ahmad@example.com',
        password: 'rahasia',
      }),
    );

    expect(registerUser.rejected.match(result)).toBe(true);
    expect(store.getState().auth.registerStatus).toBe('failed');
    expect(store.getState().auth.registerError).toBe('Email sudah digunakan');
  });
});
