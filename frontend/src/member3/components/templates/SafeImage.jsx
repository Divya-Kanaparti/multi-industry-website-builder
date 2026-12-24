import React, { useState } from 'react';
import { ImageOff } from 'lucide-react';

/**
 * SafeImage handles loading states, aspect ratios, lazy loading, and graceful
 * industry-aware fallbacks when an image URL is missing or fails to load.
 */
export default function SafeImage({
  src,
  alt,
  fallbackSrc = null,
  className = '',
  containerClassName = '',
  aspectRatio = null,
  eager = false,
  objectCover = true,
  fallbackLabel = '',
}) {
  const [failed, setFailed] = useState(false);
  const [fallbackFailed, setFallbackFailed] = useState(false);

  React.useEffect(() => {
    setFailed(false);
    setFallbackFailed(false);
  }, [src, fallbackSrc]);

  const activeSrc = !failed && src ? src : !fallbackFailed && fallbackSrc ? fallbackSrc : null;

  const handleError = () => {
    if (!failed && src) {
      setFailed(true);
    } else {
      setFallbackFailed(true);
    }
  };

  const style = aspectRatio ? { aspectRatio } : undefined;

  if (!activeSrc) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-slate-100 text-slate-400 ${containerClassName} ${className}`}
        style={style}
        role="img"
        aria-label={alt || fallbackLabel || 'Visual unavailable'}
      >
        <ImageOff className="h-7 w-7 opacity-60" aria-hidden="true" />
        {fallbackLabel ? (
          <span className="mt-2 px-3 text-center text-xs font-medium text-slate-500">
            {fallbackLabel}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <img
      src={activeSrc}
      alt={alt || 'Business visual'}
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'sync' : 'async'}
      onError={handleError}
      style={style}
      className={`${objectCover ? 'object-cover' : 'object-contain'} ${className}`}
    />
  );
}
