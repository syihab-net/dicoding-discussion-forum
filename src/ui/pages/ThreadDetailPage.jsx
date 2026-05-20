import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../states/hooks';
import Loader from '../components/Loader';
import CommentCard from '../components/CommentCard';
import CommentComposer from '../components/CommentComposer';
import VoteButtons from '../components/VoteButtons';
import Avatar from '../components/Avatar';
import { formatRelativeTime } from '../utils/date';
import {
  createNewComment,
  openThreadDetailPage,
  resetThreadDetail,
  selectThreadsState,
  toggleCommentVoteAsync,
  toggleThreadVoteAsync,
} from '../../states/threads/threadsSlice';
import { selectAuthState } from '../../states/auth/authSlice';

const ThreadDetailPage = () => {
  const { threadId } = useParams();
  const dispatch = useAppDispatch();
  const threadsState = useAppSelector(selectThreadsState);
  const authState = useAppSelector(selectAuthState);
  const detail = threadsState.detail;

  useEffect(() => {
    return () => {
      dispatch(resetThreadDetail());
    };
  }, [dispatch]);

  useEffect(() => {
    if (!threadId) {
      return;
    }

    dispatch(openThreadDetailPage(threadId));
  }, [dispatch, threadId]);

  if (detail.status === 'failed') {
    return <p className="form-error">{detail.error}</p>;
  }

  if (detail.status === 'loading' || !detail.data) {
    return <Loader variant="fullscreen" message="Memuat thread..." />;
  }

  const thread = detail.data;

  const currentUserId = authState.user?.id;

  const userVote =
		currentUserId && thread.upVotesBy.includes(currentUserId)
		  ? 'up'
		  : currentUserId && thread.downVotesBy.includes(currentUserId)
		    ? 'down'
		    : null;

  const handleVoteThread = (direction) => {
    if (!currentUserId) return;
    dispatch(toggleThreadVoteAsync({ threadId, direction, userId: currentUserId }));
  };

  const handleAddComment = async (content) => {
    const result = await dispatch(createNewComment({ threadId, content }));
    if (createNewComment.rejected.match(result)) {
      return false;
    }
    return true;
  };

  const handleVoteComment = (commentId, direction) => {
    if (!currentUserId) return;
    dispatch(toggleCommentVoteAsync({ threadId, commentId, direction, userId: currentUserId }));
  };

  return (
    <div className="thread-detail">
      <article className="thread-detail-card">
        <header className="thread-detail-header">
          <Avatar name={thread.owner?.name} src={thread.owner?.avatar} size={56} />
          <div>
            <h1>{thread.title}</h1>
            <p>
              <span className="thread-detail-author">{thread.owner?.name}</span>
              <span className="thread-detail-dot"> | </span>
              <span>{formatRelativeTime(thread.createdAt)}</span>
            </p>
            {thread.category && <span className="thread-detail-category">#{thread.category}</span>}
          </div>
        </header>
        <div className="thread-detail-body" dangerouslySetInnerHTML={{ __html: thread.body }} />
        <footer className="thread-detail-footer">
          <VoteButtons
            upCount={thread.upVotesBy.length}
            downCount={thread.downVotesBy.length}
            userVote={userVote}
            onVote={handleVoteThread}
            disabled={threadsState.voteStatus === 'loading'}
          />
          <span className="thread-detail-comments">Komentar: {thread.comments.length}</span>
        </footer>
      </article>

      <section className="thread-comments">
        <h2>Balasan</h2>
        {threadsState.voteStatus === 'failed' && threadsState.voteError && (
          <p className="form-error">{threadsState.voteError}</p>
        )}
        <CommentComposer
          status={threadsState.commentStatus}
          onSubmit={handleAddComment}
          placeholder="Bagikan pendapatmu"
        />
        {threadsState.commentStatus === 'failed' && threadsState.commentError && (
          <p className="form-error">{threadsState.commentError}</p>
        )}
        <div className="comments-list">
          {thread.comments.length === 0 && <p className="empty-state">Belum ada komentar.</p>}
          {thread.comments.map((comment) => (
            <CommentCard
              key={comment.id}
              comment={comment}
              currentUserId={currentUserId}
              onVote={(direction) => handleVoteComment(comment.id, direction)}
              disabled={threadsState.voteStatus === 'loading'}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default ThreadDetailPage;
