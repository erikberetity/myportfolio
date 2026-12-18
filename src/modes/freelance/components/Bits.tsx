import React from 'react';
import type { ResponsiveImage } from '../data/projects';
import styles from './Bits.module.css';

/** Б. — Serbian Cyrillic "B" set in Cormorant Garamond, with the accent full stop. */
export const Monogram: React.FC<{ size?: 'sm' | 'lg'; className?: string }> = ({ size = 'sm', className = '' }) => (
  <span className={`${styles.monogram} ${size === 'lg' ? styles.monogramLg : ''} ${className}`} aria-hidden="true">
    Б<span className={styles.dot}>.</span>
  </span>
);

export const Arrow: React.FC<{ direction?: 'right' | 'up' | 'down' | 'out' }> = ({ direction = 'right' }) => {
  const rotate = { right: 0, down: 90, up: -90, out: -45 }[direction];
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M1 8h13M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.4" transform={`rotate(${rotate} 8 8)`} />
    </svg>
  );
};

/** AVIF → WebP <picture> with intrinsic size to avoid layout shift. */
export const Picture: React.FC<{
  image: ResponsiveImage;
  sizes: string;
  className?: string;
  priority?: boolean;
}> = ({ image, sizes, className, priority = false }) => (
  <picture className={className}>
    <source type="image/avif" srcSet={image.avif} sizes={sizes} />
    <source type="image/webp" srcSet={image.webp} sizes={sizes} />
    <img
      src={image.fallback}
      alt={image.alt}
      width={image.width}
      height={image.height}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      // React 18 warns on camelCase fetchPriority; the lowercase attribute is passed through as-is.
      {...(priority ? { fetchpriority: 'high' } : {})}
    />
  </picture>
);
