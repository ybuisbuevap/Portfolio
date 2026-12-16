export function CropFrame({ children, className = '', dark = false, as: Tag = 'div', ...props }) {
  return (
    <Tag
      className={`crop-frame ${className}`}
      style={{ '--crop-color': dark ? 'var(--dark-ink)' : 'var(--ink)' }}
      {...props}
    >
      <span className="crop-corners" aria-hidden="true" />
      {children}
    </Tag>
  );
}
