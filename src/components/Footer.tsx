import { PROFILE } from '../data/portfolio';
import { ArrowUpRightIcon, CopyIcon } from './Icons';

interface FooterProps {
  onCopyEmail: () => void;
}

export function Footer({ onCopyEmail }: FooterProps) {
  return (
    <footer id="kontak" className="border-t border-[#E5E7EB] bg-white pt-14 pb-10 sm:pt-20 sm:pb-12">
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono-meta text-xs font-medium text-[#1E3A8A] mb-2">
              04 / Kontak
            </p>
            <h2 className="text-[clamp(1.75rem,3.4vw,2.6rem)] font-bold tracking-[-0.025em] text-[#111827] leading-tight">
              Terbuka untuk diskusi peran Full-Stack Developer atau kolaborasi teknis.
            </h2>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex min-h-[44px] items-center rounded-lg bg-[#0F172A] px-5 text-sm font-semibold text-white hover:bg-[#1E3A8A] transition-colors"
              >
                {PROFILE.email}
              </a>
              <button
                type="button"
                onClick={onCopyEmail}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#D1D5DB] bg-white px-5 text-sm font-semibold text-[#111827] hover:border-[#0F172A] hover:bg-[#F3F4F6] transition-colors"
              >
                <CopyIcon className="w-4 h-4" />
                <span>Salin Email</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:justify-end gap-3">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center justify-between gap-3 rounded-lg border border-[#E5E7EB] bg-[#FAFAFA] px-5 text-sm font-semibold text-[#111827] hover:border-[#0F172A] hover:bg-[#F3F4F6] transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRightIcon className="w-4 h-4 text-[#4B5563]" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center justify-between gap-3 rounded-lg border border-[#E5E7EB] bg-[#FAFAFA] px-5 text-sm font-semibold text-[#111827] hover:border-[#0F172A] hover:bg-[#F3F4F6] transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRightIcon className="w-4 h-4 text-[#4B5563]" />
            </a>
            <a
              href={PROFILE.cv.url}
              download={PROFILE.cv.downloadName}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#E5E7EB] bg-[#FAFAFA] px-5 text-sm font-semibold text-[#111827] hover:border-[#0F172A] hover:bg-[#F3F4F6] transition-colors"
            >
              Unduh CV
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-[#E5E7EB] pt-6 text-xs text-[#4B5563] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {PROFILE.name} ({PROFILE.shortName}). Dibangun dengan
            React, TypeScript, Vite, dan Tailwind CSS.
          </p>
          <p className="font-mono-meta">{PROFILE.location}</p>
        </div>
      </div>
    </footer>
  );
}
