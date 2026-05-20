import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchOwnProfile, loginAccount, registerAccount, setAccessToken } from '../api/forumApi';

const TOKEN_STORAGE_KEY = 'forum_access_token';

const readStoredToken = () => {
  try {
    return localStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
};

const persistToken = (token) => {
  try {
    if (token) {
      localStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  } catch {
    // ignore storage issues
  }
};

const initialState = {
  user: null,
  token: null,
  status: 'idle',
  error: null,
  registerStatus: 'idle',
  registerError: null,
  initializing: true,
};

export const initializeAuth = createAsyncThunk('auth/initialize', async (_, { rejectWithValue }) => {
  const token = readStoredToken();

  if (!token) {
    return null;
  }

  try {
    setAccessToken(token);
    const { user } = await fetchOwnProfile();

    return { token, user };
  } catch (error) {
    persistToken(null);
    return rejectWithValue(error.message);
  }
});

export const registerUser = createAsyncThunk('auth/register', async (payload, { rejectWithValue }) => {
  try {
    const { user } = await registerAccount(payload);
    return user;
  } catch (error) {
    return rejectWithValue(error.message);
  }
});

export const loginUser = createAsyncThunk('auth/login', async (payload, { rejectWithValue }) => {
  try {
    const { token } = await loginAccount(payload);
    setAccessToken(token);
    persistToken(token);

    const { user } = await fetchOwnProfile();

    return { token, user };
  } catch (error) {
    return rejectWithValue(error.message);
  }
});

export const refreshProfile = createAsyncThunk('auth/refreshProfile', async (_, { rejectWithValue }) => {
  try {
    const { user } = await fetchOwnProfile();
    return user;
  } catch (error) {
    return rejectWithValue(error.message);
  }
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.status = 'idle';
      state.error = null;
      setAccessToken('');
      persistToken(null);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(initializeAuth.fulfilled, (state, action) => {
        if (action.payload) {
          state.user = action.payload.user;
          state.token = action.payload.token;
        }
        state.initializing = false;
      })
      .addCase(initializeAuth.rejected, (state) => {
        state.user = null;
        state.token = null;
        setAccessToken('');
        state.initializing = false;
      })
      .addCase(registerUser.pending, (state) => {
        state.registerStatus = 'loading';
        state.registerError = null;
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.registerStatus = 'succeeded';
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.registerStatus = 'failed';
        state.registerError = action.payload || action.error.message;
      })
      .addCase(loginUser.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || action.error.message;
      })
      .addCase(refreshProfile.fulfilled, (state, action) => {
        state.user = action.payload;
      });
  },
});

export const { logout } = authSlice.actions;

export default authSlice.reducer;

export const selectAuthState = (state) => state.auth;
