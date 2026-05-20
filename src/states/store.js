import { createListenerMiddleware, configureStore } from '@reduxjs/toolkit';
import authReducer from './auth/authSlice';
import threadsReducer, {
  loadThreadDetail,
  loadThreads,
  openThreadDetailPage,
  openThreadsPage,
  resetThreadDetail,
} from './threads/threadsSlice';
import usersReducer, { loadUsers } from './users/usersSlice';

const listenerMiddleware = createListenerMiddleware();

listenerMiddleware.startListening({
  actionCreator: openThreadsPage,
  effect: async (_, listenerApi) => {
    const state = listenerApi.getState();

    if (state.threads.status === 'idle') {
      listenerApi.dispatch(loadThreads());
    }

    if (state.users.status === 'idle') {
      listenerApi.dispatch(loadUsers());
    }
  },
});

listenerMiddleware.startListening({
  actionCreator: openThreadDetailPage,
  effect: async (action, listenerApi) => {
    listenerApi.dispatch(resetThreadDetail());

    if (!action.payload) {
      return;
    }

    listenerApi.dispatch(loadThreadDetail(action.payload));
  },
});

const store = configureStore({
  reducer: {
    auth: authReducer,
    threads: threadsReducer,
    users: usersReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().prepend(listenerMiddleware.middleware),
});

export default store;

export const setupStore = () => store;
