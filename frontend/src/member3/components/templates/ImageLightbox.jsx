import React, { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import SafeImage from './SafeImage';

export default function ImageLightbox({
  images,
  activeIndex,
  onClose,
  onPrev,
  onNext,
}) {
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (activeIndex === null || activeIndex === undefined) return undefined;

    const doc = closeButtonRef.current?.ownerDocument || document;
    previousFocusRef.current = doc.activeElement;
    const focusTimer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 10);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowLeft' && images.length > 1) {
        event.preventDefault();
        onPrev();
      } else if (event.key === 'ArrowRight' && images.length > 1) {
        event.preventDefault();
        onNext();
      }
    };

    doc.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      doc.removeEventListener('keydown', handleKeyDown);
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    };
  }, [activeIndex, images.length, onClose, onNext, onPrev]);

  if (activeIndex === null || activeIndex === undefined || !images[activeIndex]) {
    return null;
  }

  const current = images[activeIndex];
  const hasMultiple = images.length > 1;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={current.alt || 'Image lightbox'}
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-5xl flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex w-full items-center justify-between text-white">
          <span className="text-sm font-medium text-slate-200">
            {activeIndex + 1} / {images.length}
            {current.caption || current.alt ? ` — ${current.caption || current.alt}` : ''}
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close image lightbox"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25 focus:outline-none focus:ring-2 focus:ring-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative flex w-full items-center justify-center overflow-hidden rounded-xl bg-slate-900">
          {hasMultiple ? (
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous image"
              className="absolute left-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-slate-950/75 text-white transition hover:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-white"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
          ) : null}

          <SafeImage
            src={current.imageUrl}
            alt={current.alt}
            className="max-h-[75vh] w-auto max-w-full rounded-lg"
            objectCover={false}
            eager
          />

          {hasMultiple ? (
            <button
              type="button"
              onClick={onNext}
              aria-label="Next image"
              className="absolute right-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-slate-950/75 text-white transition hover:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-white"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
