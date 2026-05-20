import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchUsers } from '../api/forumApi';

export const loadUsers = createAsyncThunk('users/loadAll', async (_, { rejectWithValue }) => {
  try {
    const { users } = await fetchUsers();
    return users;
  } catch (error) {
    return rejectWithValue(error.message);
  }
});

const initialState = {
  list: [],
  status: 'idle',
  error: null,
};

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadUsers.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(loadUsers.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.list = action.payload;
      })
      .addCase(loadUsers.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || action.error.message;
      });
  },
});

export default usersSlice.reducer;

export const selectUsersState = (state) => state.users;
