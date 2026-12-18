import React, { useEffect, useRef } from 'react';
import type { ResponsiveImage } from '../data/projects';
import styles from './Bits.module.css';

/** Б. — Serbian Cyrillic "B" in Geologica, with the orange full stop. Corners sharpen on hover. */
export const Monogram: React.FC<{ className?: string }> = ({ className = '' }) => (
  <span className={`${styles.monogram} ${className}`} aria-hidden="true">
    Б<span className={styles.dot}>.</span>
  </span>
);

export const Arrow: React.FC<{ direction?: 'right' | 'up' | 'down' | 'out' }> = ({ direction = 'right' }) => {
  const rotate = { right: 0, down: 90, up: -90, out: -45 }[direction];
  return (
    <svg className={styles.arrow} width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M1 8h13M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" transform={`rotate(${rotate} 8 8)`} />
    </svg>
  );
};

/** AVIF → WebP <picture> with intrinsic size to avoid layout shift. */
export const Picture: React.FC<{
  image: ResponsiveImage;
  sizes: string;
  className?: string;
  priority?: boolean;
  draggable?: boolean;
}> = ({ image, sizes, className, priority = false, draggable }) => (
  <picture className={className}>
    <source type="image/avif" srcSet={image.avif} sizes={sizes} />
    <source type="image/webp" srcSet={image.webp} sizes={sizes} />
    <img
      src={image.fallback}
      alt={image.alt}
      width={image.width}
      height={image.height}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      draggable={draggable}
      // lowercase attribute: React 18 passes it through untouched
      {...(priority ? { fetchpriority: 'high' } : {})}
    />
  </picture>
);

const canHover = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Element drifts a few px toward the pointer while hovered. Mouse only, off for reduced motion. */
export function useMagnetic<T extends HTMLElement>(strength = 0.25) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !canHover()) return;
    let frame = 0;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) * strength;
      const y = (e.clientY - (r.top + r.height / 2)) * strength;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
    };
    const leave = () => {
      cancelAnimationFrame(frame);
      el.style.transform = '';
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
      cancelAnimationFrame(frame);
    };
  }, [strength]);
  return ref;
}

export const MagneticLink: React.FC<React.AnchorHTMLAttributes<HTMLAnchorElement> & { strength?: number }> = ({
  strength = 0.3,
  className = '',
  children,
  ...rest
}) => {
  const ref = useMagnetic<HTMLAnchorElement>(strength);
  return (
    <a ref={ref} className={`${styles.magnetic} ${className}`} {...rest}>
      {children}
    </a>
  );
};

/** Slowly rotating circular label around an arrow. */
export const RotatingBadge: React.FC<{ text: string; href: string; label: string; className?: string }> = ({
  text,
  href,
  label,
  className = '',
}) => {
  const ref = useMagnetic<HTMLAnchorElement>(0.2);
  const repeated = `${text} · ${text} · `;
  return (
    <a ref={ref} href={href} className={`${styles.badge} ${className}`} aria-label={label}>
      <svg viewBox="0 0 120 120" className={styles.badgeRing} aria-hidden="true">
        <defs>
          <path id="badge-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
        </defs>
        <text>
          <textPath href="#badge-circle" textLength="289">
            {repeated}
          </textPath>
        </text>
      </svg>
      <span className={styles.badgeCore} aria-hidden="true">
        <Arrow direction="down" />
      </span>
    </a>
  );
};
