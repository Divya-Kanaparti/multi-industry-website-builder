import React from 'react';
import AnimatedCounter from '../../components/templates/AnimatedCounter';

export default function StatisticsSection({ stats, theme, animate = false }) {
  if (!stats) return null;

  const items = [];
  if (stats.totalProjects !== null && stats.totalProjects !== undefined) {
    items.push({
      id: 'projects',
      value: stats.totalProjects,
      suffix: stats.totalProjects > 0 ? '+' : '',
      label: theme.terminology.projectsLabel,
    });
  }
  if (stats.totalClients !== null && stats.totalClients !== undefined) {
    items.push({
      id: 'clients',
      value: stats.totalClients,
      suffix: stats.totalClients > 0 ? '+' : '',
      label: theme.terminology.clientsLabel,
    });
  }
  if (stats.yearsExperience !== null && stats.yearsExperience !== undefined) {
    items.push({
      id: 'experience',
      value: stats.yearsExperience,
      suffix: stats.yearsExperience > 0 ? ' yrs' : '',
      label: 'Years of Experience',
    });
  }
  if (Array.isArray(stats.extraStats)) {
    stats.extraStats.forEach((extra) => {
      items.push({
        id: extra.id,
        value: extra.value,
        suffix: extra.suffix || '',
        label: extra.label,
      });
    });
  }

  if (items.length === 0) return null;

  return (
    <section
      id="statistics"
      className="py-12 sm:py-16"
      style={{ backgroundColor: 'var(--site-dark-bg)', color: '#FFFFFF' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className={`grid gap-6 ${
            items.length === 1
              ? 'grid-cols-1 max-w-sm mx-auto'
              : items.length === 2
                ? 'grid-cols-1 sm:grid-cols-2'
                : 'grid-cols-1 sm:grid-cols-3'
          }`}
        >
          {items.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-white/15 bg-white/5 px-6 py-7 text-center"
            >
              <div
                className="site-heading text-3xl font-bold tracking-tight sm:text-4xl"
                style={{ color: 'color-mix(in srgb, var(--site-accent) 44%, white)' }}
              >
                <AnimatedCounter
                  value={item.value}
                  suffix={item.suffix}
                  animate={animate}
                />
              </div>
              <p className="mt-2 text-sm font-medium text-slate-200">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
