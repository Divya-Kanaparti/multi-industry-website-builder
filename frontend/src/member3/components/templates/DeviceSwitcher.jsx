import React from 'react';
import { Monitor, Smartphone, Tablet } from 'lucide-react';

export const PREVIEW_DEVICES = {
  desktop: { key: 'desktop', label: 'Desktop', width: 1440, Icon: Monitor },
  tablet: { key: 'tablet', label: 'Tablet', width: 768, Icon: Tablet },
  mobile: { key: 'mobile', label: 'Mobile', width: 375, Icon: Smartphone },
};

export default function DeviceSwitcher({ activeDevice, onChange }) {
  return (
    <div
      className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-100 p-1"
      role="group"
      aria-label="Preview viewport size"
    >
      {Object.values(PREVIEW_DEVICES).map(({ key, label, width, Icon }) => {
        const isActive = activeDevice === key;
        return (
          <button
            key={key}
            type="button"
            onClick={() => onChange(key)}
            aria-pressed={isActive}
            title={`${label} (${width}px)`}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              isActive
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">{label}</span>
          </button>
        );
      })}
    </div>
  );
}
