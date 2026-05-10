const Avatar = ({ src, alt = 'avatar', size = 'md', className = '' }) => {
  const sizeMap = { sm: 32, md: 42, lg: 64, xl: 96, '2xl': 128 };
  const px = sizeMap[size] || 42;

  const letter = alt && alt !== 'avatar' ? alt[0].toUpperCase() : '?';

  if (!src) {
    return (
      <div
        className={`avatar avatar-${size} ${className}`}
        style={{
          width: px, height: px,
          borderRadius: '50%',
          background: '#2a2825',
          border: '1px solid #333128',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: px * 0.38,
          fontWeight: 700,
          color: '#e8b86d',
          flexShrink: 0,
          fontFamily: 'DM Sans, sans-serif',
        }}
      >
        {letter}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={`avatar avatar-${size} ${className}`}
      style={{ width: px, height: px }}
      onError={(e) => {
        e.target.style.display = 'none';
      }}
    />
  );
};

export default Avatar;