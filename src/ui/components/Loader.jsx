const Loader = ({ message = 'Memuat...', variant = 'inline' }) => {
  if (variant === 'fullscreen') {
    return (
      <div className="loader-overlay">
        <div className="loader-spinner" />
        <p className="loader-message">{message}</p>
      </div>
    );
  }

  return (
    <div className="loader-inline">
      <div className="loader-spinner" />
      <span className="loader-message">{message}</span>
    </div>
  );
};

export default Loader;
