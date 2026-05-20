const VoteButtons = ({
  upCount = 0,
  downCount = 0,
  userVote = null,
  onVote,
  disabled = false,
}) => {
  const handleUpVote = () => {
    if (!onVote) return;
    onVote(userVote === 'up' ? 'neutral' : 'up');
  };

  const handleDownVote = () => {
    if (!onVote) return;
    onVote(userVote === 'down' ? 'neutral' : 'down');
  };

  return (
    <div className="vote-buttons">
      <button
        type="button"
        className={`vote-button ${userVote === 'up' ? 'vote-active' : ''}`}
        onClick={handleUpVote}
        disabled={disabled}
      >
        <span>Suka</span>
        <span>{upCount}</span>
      </button>
      <button
        type="button"
        className={`vote-button ${userVote === 'down' ? 'vote-active' : ''}`}
        onClick={handleDownVote}
        disabled={disabled}
      >
        <span>Tidak Suka</span>
        <span>{downCount}</span>
      </button>
    </div>
  );
};

export default VoteButtons;
