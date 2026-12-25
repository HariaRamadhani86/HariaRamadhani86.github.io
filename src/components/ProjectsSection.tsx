import { useMemo, useState } from 'react';
import { FILTER_CATEGORIES, FilterCategory, ProjectItem } from '../data/portfolio';
import { ArrowUpRightIcon } from './Icons';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem, triggerEl: HTMLElement | null) => void;
}

export function ProjectsSection({ projects, onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('Semua');

  const filtered = useMemo(() => {
    if (activeFilter === 'Semua') return projects;
    return projects.filter((p) => p.category === activeFilter);
  }, [projects, activeFilter]);

  const leadProject = activeFilter === 'Semua' ? filtered[0] : null;
  const gridProjects = leadProject ? filtered.slice(1) : filtered;

  return (
    <section id="proyek" className="section-rule py-14 sm:py-20 lg:py-24">
      <div className="editorial-container">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="font-mono-meta text-xs font-medium text-[#1E3A8A] mb-2">
              01 / Studi Kasus Pilihan
            </p>
            <h2 className="text-[clamp(1.75rem,3vw,2.4rem)] font-bold tracking-[-0.025em] text-[#111827]">
              Sistem yang telah dirancang dan dijalankan
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4B5563]">
              Klik proyek untuk membaca ringkasan masalah, solusi teknis, peran, dan membuka seluruh
              tangkapan layar serta diagram arsitektur.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori proyek"
            className="flex flex-wrap gap-2"
          >
            {FILTER_CATEGORIES.map((category) => {
              const isSelected = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(category)}
                  className={`inline-flex min-h-[44px] items-center rounded-lg border px-4 text-sm font-medium transition-colors ${
                    isSelected
                      ? 'border-[#0F172A] bg-[#0F172A] text-white'
                      : 'border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#9CA3AF] hover:text-[#111827]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-10 rounded-xl border border-[#E5E7EB] bg-white p-10 text-center">
            <p className="text-base font-semibold text-[#111827]">
              Tidak ada proyek untuk kategori &ldquo;{activeFilter}&rdquo;.
            </p>
            <p className="mt-2 text-sm text-[#4B5563]">
              Kembalikan filter ke semua proyek untuk melihat keseluruhan studi kasus.
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter('Semua')}
              className="mt-5 inline-flex min-h-[44px] items-center rounded-lg bg-[#0F172A] px-5 text-sm font-semibold text-white hover:bg-[#1E3A8A] transition-colors"
            >
              Tampilkan Semua Proyek
            </button>
          </div>
        ) : (
          <div className="mt-10 space-y-8">
            {leadProject && (
              <article className="group rounded-xl border border-[#E5E7EB] bg-white overflow-hidden transition-colors hover:border-[#9CA3AF]">
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="lg:col-span-7 bg-[#F3F4F6] border-b lg:border-b-0 lg:border-r border-[#E5E7EB]">
                    <button
                      type="button"
                      onClick={(e) => onSelectProject(leadProject, e.currentTarget)}
                      aria-label={`Buka galeri dan studi kasus ${leadProject.title}`}
                      className="block w-full h-full text-left focus-visible:outline-offset-[-3px]"
                    >
                      <div className="aspect-[16/9] lg:aspect-auto lg:h-full w-full overflow-hidden">
                        <img
                          src={leadProject.screenshots[1]?.src ?? leadProject.screenshots[0].src}
                          alt={leadProject.screenshots[1]?.alt ?? leadProject.screenshots[0].alt}
                          width={leadProject.screenshots[1]?.width ?? leadProject.screenshots[0].width}
                          height={leadProject.screenshots[1]?.height ?? leadProject.screenshots[0].height}
                          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
                        />
                      </div>
                    </button>
                  </div>

                  <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-3 text-xs text-[#4B5563] font-mono-meta">
                        <span>
                          {leadProject.index} / {leadProject.category}
                        </span>
                        <span>{leadProject.year}</span>
                      </div>

                      <h3 className="mt-4 text-2xl sm:text-[1.75rem] font-bold tracking-[-0.02em] text-[#111827]">
                        {leadProject.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#1E3A8A]">
                        {leadProject.subtitle}
                      </p>

                      <p className="mt-4 text-sm sm:text-[0.95rem] leading-relaxed text-[#4B5563]">
                        {leadProject.summary}
                      </p>

                      <dl className="mt-6 space-y-2 border-t border-[#E5E7EB] pt-5 text-xs">
                        <div className="flex flex-wrap justify-between gap-x-4 gap-y-1">
                          <dt className="font-mono-meta text-[#4B5563]">Organisasi</dt>
                          <dd className="font-medium text-[#111827]">{leadProject.organization}</dd>
                        </div>
                        <div className="flex flex-wrap justify-between gap-x-4 gap-y-1">
                          <dt className="font-mono-meta text-[#4B5563]">Peran</dt>
                          <dd className="font-medium text-[#111827]">{leadProject.role}</dd>
                        </div>
                      </dl>

                      <p className="mt-5 font-mono-meta text-[11px] leading-relaxed text-[#4B5563]">
                        {leadProject.stack.join(' · ')}
                      </p>
                    </div>

                    <div className="mt-7 flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={(e) => onSelectProject(leadProject, e.currentTarget)}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F172A] px-5 text-sm font-semibold text-white hover:bg-[#1E3A8A] transition-colors"
                      >
                        <span>Baca Studi Kasus</span>
                        <ArrowUpRightIcon className="w-4 h-4" />
                      </button>
                      <span className="font-mono-meta text-xs text-[#4B5563]">
                        {leadProject.screenshots.length} gambar
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            )}

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {gridProjects.map((project) => {
                const preview = project.id === 'si-mbek'
                  ? project.screenshots[2]
                  : project.id === 'qcpp-subsoiler'
                    ? project.screenshots[1]
                    : project.screenshots[0];
                const isContain = preview.fit === 'contain';

                return (
                  <article
                    key={project.id}
                    className="group flex flex-col rounded-xl border border-[#E5E7EB] bg-white overflow-hidden transition-colors hover:border-[#9CA3AF]"
                  >
                    <button
                      type="button"
                      onClick={(e) => onSelectProject(project, e.currentTarget)}
                      aria-label={`Buka galeri dan studi kasus ${project.title}`}
                      className="block w-full border-b border-[#E5E7EB] bg-[#F3F4F6] text-left focus-visible:outline-offset-[-3px]"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden">
                        <img
                          src={preview.src}
                          alt={preview.alt}
                          width={preview.width}
                          height={preview.height}
                          loading="lazy"
                          className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.015] ${
                            isContain ? 'object-contain p-3 bg-white' : 'object-cover object-top'
                          }`}
                        />
                      </div>
                    </button>

                    <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                      <div>
                        <div className="flex items-center justify-between gap-3 font-mono-meta text-xs text-[#4B5563]">
                          <span>
                            {project.index} / {project.category}
                          </span>
                          <span>{project.year}</span>
                        </div>

                        <h3 className="mt-3 text-xl font-bold tracking-[-0.02em] text-[#111827]">
                          {project.title}
                        </h3>
                        <p className="mt-1 text-xs font-medium text-[#4B5563]">
                          {project.role}
                        </p>

                        <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                          {project.summary}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#E5E7EB] pt-4">
                        <span className="font-mono-meta text-[11px] text-[#4B5563] truncate">
                          {project.stack.slice(0, 3).join(' · ')}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => onSelectProject(project, e.currentTarget)}
                          className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-lg px-3 text-sm font-semibold text-[#0F172A] hover:bg-[#F3F4F6] hover:text-[#1E3A8A] transition-colors"
                        >
                          <span>Detail</span>
                          <ArrowUpRightIcon className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
