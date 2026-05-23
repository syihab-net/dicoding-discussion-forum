/**
 * Skenario pengujian:
 * - loadThreads harus mengisi daftar thread ketika permintaan API berhasil.
 * - loadThreadDetail harus menyimpan pesan error ketika permintaan detail thread gagal.
 */
import { configureStore } from '@reduxjs/toolkit';

import threadsReducer, { loadThreadDetail, loadThreads } from './threadsSlice';

const forumApiMock = vi.hoisted(() => ({
  fetchThreadDetail: vi.fn(),
  fetchThreads: vi.fn(),
  createThread: vi.fn(),
  createComment: vi.fn(),
  voteOnThread: vi.fn(),
  voteOnComment: vi.fn(),
}));

vi.mock('../api/forumApi', () => forumApiMock);

const createStore = () => configureStore({ reducer: { threads: threadsReducer } });

describe('threads thunks', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should load threads into state after successful request', async () => {
    forumApiMock.fetchThreads.mockResolvedValue({
      threads: [
        {
          id: 'thread-1',
          title: 'Thread pertama',
          upVotesBy: undefined,
          downVotesBy: undefined,
        },
      ],
    });

    const store = createStore();
    const result = await store.dispatch(loadThreads());

    expect(loadThreads.fulfilled.match(result)).toBe(true);
    expect(store.getState().threads.status).toBe('succeeded');
    expect(store.getState().threads.items[0]).toMatchObject({
      id: 'thread-1',
      upVotesBy: [],
      downVotesBy: [],
    });
  });

  it('should store detail error when thread detail request fails', async () => {
    forumApiMock.fetchThreadDetail.mockRejectedValue(new Error('Thread tidak ditemukan'));

    const store = createStore();
    const result = await store.dispatch(loadThreadDetail('thread-404'));

    expect(loadThreadDetail.rejected.match(result)).toBe(true);
    expect(store.getState().threads.detail.status).toBe('failed');
    expect(store.getState().threads.detail.error).toBe('Thread tidak ditemukan');
  });
});
