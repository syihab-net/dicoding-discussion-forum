/**
 * Skenario pengujian:
 * - logout harus menghapus user, token, dan error auth yang tersimpan.
 * - initializeAuth.fulfilled harus menyimpan token dan user hasil preload.
 */
import authReducer, { initializeAuth, logout } from './authSlice';

describe('auth reducer', () => {
  it('should clear auth session when logout is dispatched', () => {
    const previousState = {
      user: { id: 'user-1', name: 'Ahmad' },
      token: 'token-123',
      status: 'failed',
      error: 'Login gagal',
      registerStatus: 'idle',
      registerError: null,
      initializing: false,
    };

    const nextState = authReducer(previousState, logout());

    expect(nextState.user).toBeNull();
    expect(nextState.token).toBeNull();
    expect(nextState.status).toBe('idle');
    expect(nextState.error).toBeNull();
  });

  it('should store preloaded session after initializeAuth is fulfilled', () => {
    const action = initializeAuth.fulfilled(
      {
        token: 'token-456',
        user: { id: 'user-2', name: 'Dicoding User' },
      },
      'request-id',
    );

    const nextState = authReducer(undefined, action);

    expect(nextState.initializing).toBe(false);
    expect(nextState.token).toBe('token-456');
    expect(nextState.user).toEqual({ id: 'user-2', name: 'Dicoding User' });
  });
});
