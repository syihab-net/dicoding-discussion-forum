const Avatar = ({ name = '', src, size = 40 }) => {
  const initials = name ? name.charAt(0).toUpperCase() : '?';

  if (src) {
    return <img className="avatar" src={src} alt={name} style={{ width: size, height: size }} />;
  }

  return (
    <div className="avatar avatar-fallback" style={{ width: size, height: size }}>
      {initials}
    </div>
  );
};

export default Avatar;
