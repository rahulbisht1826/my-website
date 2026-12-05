import React from 'react';

/**
 * Reusable scrapbook photograph frame.
 * Variants: polaroid, print, pinned, clean.
 */
export default function PhotoFrame({
  src,
  alt = '',
  label,
  caption,
  variant = 'polaroid',
  tape = true,
  rotation = 0,
  className = '',
  imagePosition = 'center',
  aspectRatio
}) {
  return (
    <figure
      className={['photo-frame', 'photo-frame--' + variant, className].filter(Boolean).join(' ')}
      style={{ '--frame-rotation': rotation + 'deg', '--frame-ratio': aspectRatio || '4 / 3' }}
    >
      {tape && <span className="photo-frame__tape" aria-hidden="true" />}
      {label && <span className="photo-frame__label">{label}</span>}
      <div className="photo-frame__image">
        <img src={src} alt={alt} loading="lazy" style={{ objectPosition: imagePosition }} />
      </div>
      {caption && <figcaption className="photo-frame__caption">{caption}</figcaption>}
    </figure>
  );
}
