/**
 * Gooey blob hover CTA button/link sharing the global #goo SVG filter.
 */
export default function BlobButton({
  as = 'button',
  children,
  className = '',
  variant = 'primary',
  size = 'md',
  type = 'button',
  ...props
}) {
  const Component = as;
  const elementProps = as === 'button' ? { type, ...props } : props;

  return (
    <Component
      className={`blob-btn blob-btn--${variant} blob-btn--${size} ${className}`.trim()}
      {...elementProps}
    >
      <span className="blob-btn__content">{children}</span>
      <span className="blob-btn__inner" aria-hidden="true">
        <span className="blob-btn__blobs">
          <span className="blob-btn__blob" />
          <span className="blob-btn__blob" />
          <span className="blob-btn__blob" />
          <span className="blob-btn__blob" />
        </span>
      </span>
    </Component>
  );
}
