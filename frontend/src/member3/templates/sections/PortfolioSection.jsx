import React from 'react';
import { ExternalLink } from 'lucide-react';
import SafeImage from '../../components/templates/SafeImage';

export default function PortfolioSection({
  portfolio = [],
  theme,
  isDemo = false,
  variant = 'professional',
}) {
  if (!Array.isArray(portfolio) || portfolio.length === 0) return null;

  return (
    <section
      id="portfolio"
      className="border-t py-14 sm:py-20"
      style={{
        backgroundColor: 'var(--site-background)',
        borderColor: 'var(--site-border)',
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span
            className="text-xs font-semibold uppercase tracking-[0.18em]"
            style={{ color: 'var(--site-accent)' }}
          >
            Showcase
          </span>
          <h2 className="site-heading mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
            {theme.terminology.portfolioHeading}
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {portfolio.map((project, index) => {
            const fallbackImg = isDemo
              ? theme.imagery.portfolio[index % theme.imagery.portfolio.length]
              : null;
            const imgSrc = project.imageUrl || fallbackImg;

            return (
              <article
                key={project.id || `${project.title}-${index}`}
                className={`group flex flex-col overflow-hidden rounded-2xl border bg-white transition ${
                  variant === 'premium' ? 'hover:-translate-y-1 hover:shadow-xl' : 'hover:shadow-md'
                }`}
                style={{ borderColor: 'var(--site-border)' }}
              >
                {imgSrc ? (
                  <div className="overflow-hidden">
                    <SafeImage
                      src={imgSrc}
                      alt={project.title}
                      className={`h-56 w-full transition duration-300 ${
                        variant === 'premium' ? 'group-hover:scale-105' : ''
                      }`}
                    />
                  </div>
                ) : null}

                <div className="flex flex-1 flex-col p-6">
                  {project.category ? (
                    <span
                      className="text-xs font-semibold uppercase tracking-wider"
                      style={{ color: 'var(--site-accent)' }}
                    >
                      {project.category}
                    </span>
                  ) : null}
                  <h3 className="site-heading mt-1.5 text-xl font-bold">{project.title}</h3>
                  {project.description ? (
                    <p
                      className="mt-2 flex-1 text-sm leading-relaxed"
                      style={{ color: 'var(--site-muted)' }}
                    >
                      {project.description}
                    </p>
                  ) : null}

                  {project.projectUrl ? (
                    <div className="mt-4 pt-2">
                      <a
                        href={project.projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold transition hover:opacity-80"
                        style={{ color: 'var(--site-primary)' }}
                      >
                        View Project
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
