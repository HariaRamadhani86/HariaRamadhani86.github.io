import { useCallback, useEffect, useRef, useState } from 'react';
import { ProjectItem } from '../data/portfolio';
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon, ExpandIcon } from './Icons';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lightboxCloseRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setLightboxIndex(null);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [project]);

  useEffect(() => {
    if (lightboxIndex !== null) {
      lightboxCloseRef.current?.focus();
    }
  }, [lightboxIndex]);

  const stepLightbox = useCallback(
    (delta: number) => {
      if (!project || lightboxIndex === null) return;
      const total = project.screenshots.length;
      setLightboxIndex((lightboxIndex + delta + total) % total);
    },
    [project, lightboxIndex],
  );

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        if (lightboxIndex !== null) {
          setLightboxIndex(null);
        } else {
          onClose();
        }
      } else if (lightboxIndex !== null && event.key === 'ArrowRight') {
        event.preventDefault();
        stepLightbox(1);
      } else if (lightboxIndex !== null && event.key === 'ArrowLeft') {
        event.preventDefault();
        stepLightbox(-1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, lightboxIndex, onClose, stepLightbox]);

  if (!project) return null;

  const activeShot = lightboxIndex !== null ? project.screenshots[lightboxIndex] : null;

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#0F172A]/60 p-0 sm:p-6 animate-overlay-in"
        onClick={onClose}
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="relative w-full max-w-4xl max-h-[92dvh] overflow-y-auto rounded-t-xl sm:rounded-xl bg-white border border-[#E5E7EB] shadow-2xl animate-sheet-in"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#E5E7EB] bg-white px-5 py-3.5 sm:px-8">
            <div className="min-w-0 font-mono-meta text-xs text-[#4B5563] truncate">
              {project.index} / {project.organization} / {project.year}
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Tutup studi kasus"
              className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] text-[#111827] hover:bg-[#F3F4F6] transition-colors"
            >
              <CloseIcon className="w-4 h-4" />
            </button>
          </div>

          <div className="p-5 sm:p-8 space-y-8">
            <div>
              <h2
                id="case-study-title"
                className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#111827]"
              >
                {project.title}
              </h2>
              <p className="mt-1.5 text-base font-medium text-[#1E3A8A]">{project.subtitle}</p>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4B5563]">
                {project.summary}
              </p>
            </div>

            <dl className="grid grid-cols-1 gap-4 border-y border-[#E5E7EB] py-5 sm:grid-cols-3">
              <div>
                <dt className="font-mono-meta text-xs text-[#4B5563]">Peran</dt>
                <dd className="mt-1 text-sm font-semibold text-[#111827]">{project.role}</dd>
              </div>
              <div>
                <dt className="font-mono-meta text-xs text-[#4B5563]">Kategori</dt>
                <dd className="mt-1 text-sm font-semibold text-[#111827]">
                  {project.category}
                </dd>
              </div>
              <div>
                <dt className="font-mono-meta text-xs text-[#4B5563]">Tahun</dt>
                <dd className="mt-1 font-mono-meta text-sm font-semibold text-[#111827]">
                  {project.year}
                </dd>
              </div>
            </dl>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
              <div className="md:col-span-5 space-y-3">
                <h3 className="font-mono-meta text-xs font-semibold text-[#1E3A8A]">
                  Masalah
                </h3>
                <p className="text-sm leading-relaxed text-[#374151]">{project.problem}</p>
                <p className="border-t border-[#E5E7EB] pt-3 text-xs leading-relaxed text-[#4B5563]">
                  {project.impactNote}
                </p>
              </div>

              <div className="md:col-span-7 space-y-3">
                <h3 className="font-mono-meta text-xs font-semibold text-[#1E3A8A]">
                  Solusi Teknis
                </h3>
                <ul className="space-y-2.5 text-sm leading-relaxed text-[#374151]">
                  {project.solution.map((step, i) => (
                    <li key={step} className="flex items-start gap-3">
                      <span className="font-mono-meta mt-0.5 text-xs font-medium text-[#4B5563] shrink-0">
                        0{i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <h3 className="font-mono-meta text-xs font-semibold text-[#4B5563] mb-3">
                Tech Stack
              </h3>
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="font-mono-meta rounded-md border border-[#E5E7EB] bg-[#FAFAFA] px-2.5 py-1 text-xs font-medium text-[#111827]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                <h3 className="text-base font-bold text-[#111827]">
                  Galeri Tangkapan Layar &amp; Diagram ({project.screenshots.length})
                </h3>
                <span className="text-xs text-[#4B5563]">
                  Klik gambar untuk memperbesar (panah keyboard / Esc)
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {project.screenshots.map((shot, idx) => (
                  <figure key={shot.src} className="flex flex-col">
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      aria-label={`Perbesar gambar ${idx + 1}: ${shot.caption}`}
                      className="group relative overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#F9FAFB] text-left hover:border-[#0F172A] transition-colors"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden">
                        <img
                          src={shot.src}
                          alt={shot.alt}
                          width={shot.width}
                          height={shot.height}
                          className={`h-full w-full transition-transform duration-200 group-hover:scale-[1.02] ${
                            shot.fit === 'contain'
                              ? 'object-contain p-2 bg-white'
                              : 'object-cover object-top'
                          }`}
                        />
                      </div>
                      <span className="font-mono-meta absolute bottom-2 right-2 inline-flex items-center gap-1 rounded bg-[#0F172A]/85 px-2 py-1 text-[11px] font-medium text-white">
                        <ExpandIcon className="w-3 h-3" />
                        <span>
                          {idx + 1}/{project.screenshots.length}
                        </span>
                      </span>
                    </button>
                    <figcaption className="mt-2 text-xs leading-relaxed text-[#4B5563]">
                      {shot.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {activeShot && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau diperbesar ${lightboxIndex + 1} dari ${project.screenshots.length}`}
          className="fixed inset-0 z-[70] flex flex-col bg-[#0F172A]/95 p-4 sm:p-6 animate-overlay-in"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="flex items-center justify-between gap-4 pb-3 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="font-mono-meta text-xs text-[#CBD5E1]">
              {project.title} / {lightboxIndex + 1} dari {project.screenshots.length}
            </div>
            <button
              ref={lightboxCloseRef}
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Tutup tampilan penuh"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-white/20 text-white hover:bg-white/10 transition-colors"
            >
              <CloseIcon className="w-5 h-5" />
            </button>
          </div>

          <div
            className="relative flex flex-1 min-h-0 items-center justify-center gap-2 sm:gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            {project.screenshots.length > 1 && (
              <button
                type="button"
                onClick={() => stepLightbox(-1)}
                aria-label="Gambar sebelumnya"
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg border border-white/20 bg-[#0F172A]/80 text-white hover:bg-white/15 transition-colors"
              >
                <ChevronLeftIcon className="w-5 h-5" />
              </button>
            )}

            <div className="flex max-h-full max-w-full flex-1 items-center justify-center overflow-hidden rounded-lg bg-white p-1.5 sm:p-2">
              <img
                src={activeShot.src}
                alt={activeShot.alt}
                width={activeShot.width}
                height={activeShot.height}
                className="max-h-[72dvh] w-auto max-w-full object-contain"
              />
            </div>

            {project.screenshots.length > 1 && (
              <button
                type="button"
                onClick={() => stepLightbox(1)}
                aria-label="Gambar berikutnya"
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg border border-white/20 bg-[#0F172A]/80 text-white hover:bg-white/15 transition-colors"
              >
                <ChevronRightIcon className="w-5 h-5" />
              </button>
            )}
          </div>

          <p
            className="pt-3 text-center text-xs sm:text-sm text-[#E2E8F0] max-w-2xl mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {activeShot.caption}
          </p>
        </div>
      )}
    </>
  );
}
