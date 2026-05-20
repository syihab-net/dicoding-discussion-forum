import { formatRelativeTime } from '../utils/date';
import Avatar from './Avatar';
import VoteButtons from './VoteButtons';

const CommentCard = ({ comment, currentUserId, onVote, disabled = false }) => {
  const userVote = comment.upVotesBy.includes(currentUserId)
    ? 'up'
    : comment.downVotesBy.includes(currentUserId)
      ? 'down'
      : null;

  return (
    <div className="comment-card">
      <Avatar name={comment.owner?.name} src={comment.owner?.avatar} size={32} />
      <div className="comment-card-body">
        <div className="comment-card-header">
          <span className="comment-author">{comment.owner?.name || 'Anonim'}</span>
          <span className="comment-date">{formatRelativeTime(comment.createdAt)}</span>
        </div>
        <p className="comment-content">{comment.content}</p>
        <VoteButtons
          upCount={comment.upVotesBy.length}
          downCount={comment.downVotesBy.length}
          userVote={userVote}
          onVote={(direction) => onVote?.(direction)}
          disabled={disabled}
        />
      </div>
    </div>
  );
};

export default CommentCard;
