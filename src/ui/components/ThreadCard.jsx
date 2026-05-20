import { Link } from 'react-router-dom';
import { formatRelativeTime } from '../utils/date';
import Avatar from './Avatar';
import VoteButtons from './VoteButtons';

const truncate = (text = '', limit = 180) => {
  if (text.length <= limit) return text;
  return `${text.slice(0, limit)}...`;
};

const ThreadCard = ({ thread, currentUserId, onVote, disabled = false }) => {
  const userVote = thread.upVotesBy.includes(currentUserId)
    ? 'up'
    : thread.downVotesBy.includes(currentUserId)
      ? 'down'
      : null;

  const plainBody = thread.body ? thread.body.replace(/<[^>]+>/g, '') : '';

  return (
    <article className="thread-card">
      <header className="thread-card-header">
        <Avatar name={thread.ownerName || thread.owner?.name} src={thread.owner?.avatar} size={48} />
        <div>
          <h3 className="thread-card-title">
            <Link to={`/threads/${thread.id}`}>{thread.title}</Link>
          </h3>
          <p className="thread-card-meta">
            <span>{thread.ownerName || thread.owner?.name || 'Anonim'}</span>
            <span>|</span>
            <span>{formatRelativeTime(thread.createdAt)}</span>
            {thread.category && (
              <span className="thread-card-category">#{thread.category}</span>
            )}
          </p>
        </div>
      </header>
      <p className="thread-card-body">{truncate(plainBody)}</p>
      <footer className="thread-card-footer">
        <VoteButtons
          upCount={thread.upVotesBy.length}
          downCount={thread.downVotesBy.length}
          userVote={userVote}
          onVote={(direction) => onVote?.(direction)}
          disabled={disabled}
        />
        <Link className="thread-card-comments" to={`/threads/${thread.id}`}>
          Komentar: {thread.totalComments || 0}
        </Link>
      </footer>
    </article>
  );
};

export default ThreadCard;
