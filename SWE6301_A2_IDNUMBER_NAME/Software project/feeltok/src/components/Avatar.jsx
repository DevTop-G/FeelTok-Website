export default function Avatar({
  src,
  alt = '',
  fallback = '?',
  color = '#641E71',
  textColor,
  size = 'md',
  shape = 'circle',
  className = '',
  style = {},
}) {
  const sizeClass = size === 'sm' ? 'avatar-sm' : size === 'lg' ? 'avatar-lg' : '';
  const shapeClass = shape === 'rounded' ? 'avatar-rounded' : '';

  return (
    <div
      className={`avatar ${sizeClass} ${shapeClass} ${src ? 'has-photo' : ''} ${className}`.trim()}
      style={{
        background: color,
        ...(textColor ? { color: textColor } : {}),
        ...style,
      }}
    >
      {src ? (
        <img src={src} alt={alt} className="avatar-img" />
      ) : (
        fallback
      )}
    </div>
  );
}
