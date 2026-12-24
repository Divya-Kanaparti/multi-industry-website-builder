import React from 'react';

export default function WebsiteSkeleton({ label = 'Loading website...' }) {
  return (
    <div className="min-h-screen bg-slate-50" aria-busy="true" aria-label={label}>
      <div className="border-b border-slate-200 bg-white px-6 py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 animate-pulse rounded-lg bg-slate-200" />
            <div className="h-5 w-44 animate-pulse rounded bg-slate-200" />
          </div>
          <div className="hidden gap-6 md:flex">
            <div className="h-4 w-16 animate-pulse rounded bg-slate-200" />
            <div className="h-4 w-16 animate-pulse rounded bg-slate-200" />
            <div className="h-4 w-20 animate-pulse rounded bg-slate-200" />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="space-y-4">
            <div className="h-4 w-32 animate-pulse rounded bg-slate-200" />
            <div className="h-12 w-full animate-pulse rounded-lg bg-slate-200" />
            <div className="h-12 w-3/4 animate-pulse rounded-lg bg-slate-200" />
            <div className="h-20 w-full animate-pulse rounded-lg bg-slate-200" />
            <div className="flex gap-3 pt-2">
              <div className="h-11 w-36 animate-pulse rounded-lg bg-slate-200" />
              <div className="h-11 w-36 animate-pulse rounded-lg bg-slate-200" />
            </div>
          </div>
          <div className="h-80 w-full animate-pulse rounded-2xl bg-slate-200" />
        </div>

        <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div key={item} className="h-44 animate-pulse rounded-xl bg-white p-6 shadow-sm">
              <div className="h-10 w-10 rounded-lg bg-slate-200" />
              <div className="mt-4 h-5 w-40 rounded bg-slate-200" />
              <div className="mt-3 h-14 w-full rounded bg-slate-100" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
