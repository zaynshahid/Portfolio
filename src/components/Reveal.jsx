import { useRef } from 'react';
import { useScrollReveal } from '../hooks/usePortfolioHooks';

/**
 * Reusable IntersectionObserver scroll-reveal wrapper using transform and opacity.
 */
export default function Reveal({
  as = 'div',
  delay = 0,
  className = '',
  style,
  children,
  ...props
}) {
  const ref = useRef(null);
  const isVisible = useScrollReveal(ref);
  const Component = as;

  return (
    <Component
      ref={ref}
      className={`reveal ${isVisible ? 'is-visible' : ''} ${className}`.trim()}
      style={{
        '--reveal-delay': `${delay}ms`,
        ...style,
      }}
      {...props}
    >
      {children}
    </Component>
  );
}
