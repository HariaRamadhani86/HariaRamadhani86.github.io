import { PUBLICATION } from '../data/portfolio';
import { ArrowUpRightIcon } from './Icons';

interface PublicationSectionProps {
  onOpenSiMbek: (triggerEl: HTMLElement | null) => void;
}

export function PublicationSection({ onOpenSiMbek }: PublicationSectionProps) {
  return (
    <section id="publikasi" className="bg-[#0F172A] text-white py-14 sm:py-20 lg:py-24">
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          <div className="lg:col-span-4">
            <p className="font-mono-meta text-xs font-medium text-[#93C5FD] mb-2">
              03 / Publikasi &amp; Riset
            </p>
            <h2 className="text-[clamp(1.75rem,3vw,2.25rem)] font-bold tracking-[-0.025em] text-white">
              {PUBLICATION.venue}
            </h2>
            <p className="mt-2 font-mono-meta text-sm text-[#CBD5E1]">
              Tahun {PUBLICATION.year}
            </p>
            <p className="mt-3 inline-block rounded-md border border-white/25 px-2.5 py-1 font-mono-meta text-xs text-[#E2E8F0]">
              {PUBLICATION.status}
            </p>
          </div>

          <div className="lg:col-span-8">
            <blockquote className="border-t border-white/15 pt-6 lg:border-t-0 lg:pt-0">
              <p className="text-xl sm:text-2xl font-bold leading-snug tracking-[-0.015em] text-white">
                &ldquo;{PUBLICATION.title}&rdquo;
              </p>
              <footer className="mt-3 text-sm text-[#CBD5E1]">{PUBLICATION.authors}</footer>
            </blockquote>

            <p className="mt-5 max-w-[66ch] text-sm sm:text-base leading-relaxed text-[#E2E8F0]">
              {PUBLICATION.summary}
            </p>

            <ul className="mt-6 flex flex-wrap gap-2">
              {PUBLICATION.keywords.map((kw) => (
                <li
                  key={kw}
                  className="font-mono-meta rounded-md border border-white/20 px-2.5 py-1 text-xs text-[#E2E8F0]"
                >
                  {kw}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={(e) => onOpenSiMbek(e.currentTarget)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-white px-5 text-sm font-semibold text-[#0F172A] hover:bg-[#E2E8F0] transition-colors"
              >
                <span>Lihat Studi Kasus SI MBEK</span>
                <ArrowUpRightIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
