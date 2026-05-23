/**
 * Skenario pengujian:
 * - resetThreadDetail harus mengembalikan detail thread ke kondisi awal.
 * - createNewComment.fulfilled harus menambahkan komentar baru dan menaikkan total komentar thread.
 */
import threadsReducer, { createNewComment, resetThreadDetail } from './threadsSlice';

describe('threads reducer', () => {
  it('should reset thread detail state', () => {
    const previousState = {
      items: [],
      status: 'idle',
      error: null,
      detail: {
        data: { id: 'thread-1', comments: [{ id: 'comment-1' }] },
        status: 'succeeded',
        error: 'old error',
      },
      creationStatus: 'idle',
      creationError: null,
      commentStatus: 'failed',
      commentError: 'Gagal komentar',
      voteStatus: 'failed',
      voteError: 'Gagal vote',
    };

    const nextState = threadsReducer(previousState, resetThreadDetail());

    expect(nextState.detail).toEqual({ data: null, status: 'idle', error: null });
    expect(nextState.commentStatus).toBe('idle');
    expect(nextState.voteStatus).toBe('idle');
    expect(nextState.commentError).toBeNull();
    expect(nextState.voteError).toBeNull();
  });

  it('should append comment and increase thread total comments', () => {
    const previousState = {
      items: [{ id: 'thread-1', totalComments: 1 }],
      status: 'succeeded',
      error: null,
      detail: {
        data: {
          id: 'thread-1',
          comments: [{ id: 'comment-1', upVotesBy: [], downVotesBy: [] }],
        },
        status: 'succeeded',
        error: null,
      },
      creationStatus: 'idle',
      creationError: null,
      commentStatus: 'loading',
      commentError: null,
      voteStatus: 'idle',
      voteError: null,
    };

    const action = createNewComment.fulfilled(
      {
        threadId: 'thread-1',
        comment: {
          id: 'comment-2',
          content: 'Komentar baru',
          upVotesBy: undefined,
          downVotesBy: undefined,
        },
      },
      'request-id',
      { threadId: 'thread-1', content: 'Komentar baru' },
    );

    const nextState = threadsReducer(previousState, action);

    expect(nextState.commentStatus).toBe('succeeded');
    expect(nextState.detail.data.comments).toHaveLength(2);
    expect(nextState.detail.data.comments[1]).toMatchObject({
      id: 'comment-2',
      upVotesBy: [],
      downVotesBy: [],
    });
    expect(nextState.items[0].totalComments).toBe(2);
  });
});
