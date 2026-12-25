import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';

export default function TestimonialsSection({ reviews = [], theme }) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!Array.isArray(reviews) || reviews.length === 0) return null;

  const current = reviews[activeIndex] || reviews[0];
  const hasMultiple = reviews.length > 1;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="reviews"
      className="border-t py-14 sm:py-20"
      style={{
        backgroundColor: 'var(--site-background)',
        borderColor: 'var(--site-border)',
      }}
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center">
          <span
            className="text-xs font-semibold uppercase tracking-[0.18em]"
            style={{ color: 'var(--site-accent)' }}
          >
            Testimonials
          </span>
          <h2 className="site-heading mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
            {theme.terminology.reviewsHeading}
          </h2>
        </div>

        <div
          className="mt-10 rounded-2xl border bg-white p-6 shadow-sm sm:p-10"
          style={{ borderColor: 'var(--site-border)' }}
        >
          <div className="flex items-center justify-between gap-4">
            <Quote
              className="h-8 w-8 opacity-30"
              style={{ color: 'var(--site-primary)' }}
              aria-hidden="true"
            />
            {current.rating ? (
              <div
                className="flex items-center gap-1"
                aria-label={`Rated ${current.rating} out of 5 stars`}
              >
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`h-4 w-4 ${
                      star <= Math.round(current.rating)
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-slate-300'
                    }`}
                    aria-hidden="true"
                  />
                ))}
              </div>
            ) : null}
          </div>

          <blockquote className="mt-5 text-lg leading-relaxed text-slate-800 sm:text-xl">
            “{current.reviewText}”
          </blockquote>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t pt-5" style={{ borderColor: 'var(--site-border)' }}>
            <div>
              <p className="site-heading font-bold text-slate-900">{current.clientName}</p>
              {current.designation ? (
                <p className="text-sm" style={{ color: 'var(--site-muted)' }}>
                  {current.designation}
                </p>
              ) : null}
            </div>

            {hasMultiple ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border transition hover:bg-slate-50"
                  style={{ borderColor: 'var(--site-border)' }}
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <span className="px-2 text-xs font-medium text-slate-500">
                  {activeIndex + 1} / {reviews.length}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border transition hover:bg-slate-50"
                  style={{ borderColor: 'var(--site-border)' }}
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
