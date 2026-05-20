import { createAction, createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
  createComment,
  createThread,
  fetchThreadDetail,
  fetchThreads,
  voteOnComment,
  voteOnThread,
} from '../api/forumApi';

const initializeVoteBuckets = (items) => (Array.isArray(items) ? [...items] : []);

const formatThread = (thread) => ({
  ...thread,
  upVotesBy: initializeVoteBuckets(thread?.upVotesBy),
  downVotesBy: initializeVoteBuckets(thread?.downVotesBy),
});

const toggleThreadVote = (thread, userId, direction) => {
  if (!thread) return thread;

  const upVotesBy = initializeVoteBuckets(thread.upVotesBy).filter((id) => id !== userId);
  const downVotesBy = initializeVoteBuckets(thread.downVotesBy).filter((id) => id !== userId);

  if (direction === 'up') {
    upVotesBy.push(userId);
  }

  if (direction === 'down') {
    downVotesBy.push(userId);
  }

  return {
    ...thread,
    upVotesBy,
    downVotesBy,
  };
};

const toggleCommentVote = (comments, commentId, userId, direction) => {
  return comments.map((comment) => {
    if (comment.id !== commentId) {
      return comment;
    }

    const upVotesBy = initializeVoteBuckets(comment.upVotesBy).filter((id) => id !== userId);
    const downVotesBy = initializeVoteBuckets(comment.downVotesBy).filter((id) => id !== userId);

    if (direction === 'up') {
      upVotesBy.push(userId);
    }

    if (direction === 'down') {
      downVotesBy.push(userId);
    }

    return {
      ...comment,
      upVotesBy,
      downVotesBy,
    };
  });
};

export const openThreadsPage = createAction('threads/openPage');
export const openThreadDetailPage = createAction('threads/openDetailPage');

export const loadThreads = createAsyncThunk('threads/loadAll', async (_, { rejectWithValue }) => {
  try {
    const { threads } = await fetchThreads();
    return threads;
  } catch (error) {
    return rejectWithValue(error.message);
  }
});

export const loadThreadDetail = createAsyncThunk('threads/loadDetail', async (threadId, { rejectWithValue }) => {
  try {
    const { detailThread } = await fetchThreadDetail(threadId);
    return detailThread;
  } catch (error) {
    return rejectWithValue(error.message);
  }
});

export const createNewThread = createAsyncThunk('threads/create', async (payload, { rejectWithValue }) => {
  try {
    const { thread } = await createThread(payload);
    return thread;
  } catch (error) {
    return rejectWithValue(error.message);
  }
});

export const createNewComment = createAsyncThunk('threads/createComment', async ({ threadId, content }, { rejectWithValue }) => {
  try {
    const { comment } = await createComment({ threadId, content });
    return { threadId, comment };
  } catch (error) {
    return rejectWithValue(error.message);
  }
});

export const toggleThreadVoteAsync = createAsyncThunk('threads/voteThread', async ({ threadId, direction, userId }, { rejectWithValue }) => {
  try {
    await voteOnThread({ threadId, direction });
    return { threadId, direction, userId };
  } catch (error) {
    return rejectWithValue(error.message);
  }
});

export const toggleCommentVoteAsync = createAsyncThunk('threads/voteComment', async ({ threadId, commentId, direction, userId }, { rejectWithValue }) => {
  try {
    await voteOnComment({ threadId, commentId, direction });
    return { threadId, commentId, direction, userId };
  } catch (error) {
    return rejectWithValue(error.message);
  }
});

const initialState = {
  items: [],
  status: 'idle',
  error: null,
  detail: {
    data: null,
    status: 'idle',
    error: null,
  },
  creationStatus: 'idle',
  creationError: null,
  commentStatus: 'idle',
  commentError: null,
  voteStatus: 'idle',
  voteError: null,
};

const threadsSlice = createSlice({
  name: 'threads',
  initialState,
  reducers: {
    resetThreadDetail: (state) => {
      state.detail = { data: null, status: 'idle', error: null };
      state.commentStatus = 'idle';
      state.commentError = null;
      state.voteStatus = 'idle';
      state.voteError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadThreads.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(loadThreads.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload.map((thread) => formatThread(thread));
      })
      .addCase(loadThreads.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || action.error.message;
      })
      .addCase(loadThreadDetail.pending, (state) => {
        state.detail.status = 'loading';
        state.detail.error = null;
      })
      .addCase(loadThreadDetail.fulfilled, (state, action) => {
        state.detail.status = 'succeeded';
        const detail = action.payload || null;

        if (detail) {
          state.detail.data = {
            ...detail,
            comments: [...initializeVoteBuckets(detail.comments)],
            upVotesBy: [...initializeVoteBuckets(detail.upVotesBy)],
            downVotesBy: [...initializeVoteBuckets(detail.downVotesBy)],
          };
        } else {
          state.detail.data = null;
        }
        state.voteStatus = 'idle';
        state.voteError = null;
        state.commentStatus = 'idle';
        state.commentError = null;
      })
      .addCase(loadThreadDetail.rejected, (state, action) => {
        state.detail.status = 'failed';
        state.detail.error = action.payload || action.error.message;
      })
      .addCase(createNewThread.pending, (state) => {
        state.creationStatus = 'loading';
        state.creationError = null;
      })
      .addCase(createNewThread.fulfilled, (state, action) => {
        state.creationStatus = 'succeeded';
        const formatted = formatThread(action.payload);
        state.items = [formatted, ...state.items];
      })
      .addCase(createNewThread.rejected, (state, action) => {
        state.creationStatus = 'failed';
        state.creationError = action.payload || action.error.message;
      })
      .addCase(createNewComment.pending, (state) => {
        state.commentStatus = 'loading';
        state.commentError = null;
      })
      .addCase(createNewComment.fulfilled, (state, action) => {
        state.commentStatus = 'succeeded';
        const { threadId, comment } = action.payload;
        const normalizedComment = {
          ...comment,
          upVotesBy: initializeVoteBuckets(comment?.upVotesBy),
          downVotesBy: initializeVoteBuckets(comment?.downVotesBy),
        };

        if (state.detail.data && state.detail.data.id === threadId) {
          const currentComments = initializeVoteBuckets(state.detail.data.comments);
          state.detail.data.comments = [...currentComments, normalizedComment];
        }

        state.items = state.items.map((thread) => {
          if (thread.id !== threadId) {
            return thread;
          }

          return {
            ...thread,
            totalComments: (thread.totalComments || 0) + 1,
          };
        });
      })
      .addCase(createNewComment.rejected, (state, action) => {
        state.commentStatus = 'failed';
        state.commentError = action.payload || action.error.message;
      })
      .addCase(toggleThreadVoteAsync.pending, (state) => {
        state.voteStatus = 'loading';
        state.voteError = null;
      })
      .addCase(toggleThreadVoteAsync.fulfilled, (state, action) => {
        state.voteStatus = 'succeeded';
        const { threadId, direction, userId } = action.payload;

        state.items = state.items.map((thread) => {
          if (thread.id !== threadId) {
            return thread;
          }

          return toggleThreadVote(thread, userId, direction);
        });

        if (state.detail.data && state.detail.data.id === threadId) {
          state.detail.data = toggleThreadVote(state.detail.data, userId, direction);
        }
      })
      .addCase(toggleThreadVoteAsync.rejected, (state, action) => {
        state.voteStatus = 'failed';
        state.voteError = action.payload || action.error.message;
      })
      .addCase(toggleCommentVoteAsync.pending, (state) => {
        state.voteStatus = 'loading';
        state.voteError = null;
      })
      .addCase(toggleCommentVoteAsync.fulfilled, (state, action) => {
        state.voteStatus = 'succeeded';
        const { threadId, commentId, direction, userId } = action.payload;

        if (state.detail.data && state.detail.data.id === threadId) {
          state.detail.data.comments = toggleCommentVote(
            state.detail.data.comments,
            commentId,
            userId,
            direction,
          );
        }
      })
      .addCase(toggleCommentVoteAsync.rejected, (state, action) => {
        state.voteStatus = 'failed';
        state.voteError = action.payload || action.error.message;
      });
  },
});

export const { resetThreadDetail } = threadsSlice.actions;

export default threadsSlice.reducer;

export const selectThreadsState = (state) => state.threads;
