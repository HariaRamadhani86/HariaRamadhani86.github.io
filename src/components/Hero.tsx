import { PROFILE, TRACK_RECORD } from '../data/portfolio';

export function Hero() {
  return (
    <section id="beranda" className="pt-6 pb-10 sm:pt-8 sm:pb-14 lg:pt-10 lg:pb-16">
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 lg:items-center">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="font-mono-meta text-xs font-medium text-[#1E3A8A] tracking-tight mb-3">
                {PROFILE.role} / {PROFILE.location}
              </p>

              <h1 className="max-w-[24ch] text-[clamp(1.85rem,3.3vw,2.7rem)] font-bold leading-[1.12] tracking-[-0.028em] text-[#111827] text-balance">
                {PROFILE.headline}
              </h1>

              <p className="mt-4 max-w-[58ch] text-sm sm:text-base leading-[1.65] text-[#4B5563]">
                {PROFILE.bio}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#proyek"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#0F172A] px-6 text-sm font-semibold text-white hover:bg-[#1E3A8A] active:bg-[#0F172A] transition-colors"
                >
                  Lihat Studi Kasus
                </a>
                <a
                  href="#kontak"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#D1D5DB] bg-white px-6 text-sm font-semibold text-[#111827] hover:border-[#0F172A] hover:bg-[#F3F4F6] transition-colors"
                >
                  Hubungi
                </a>
              </div>
            </div>

            <dl className="mt-8 grid grid-cols-1 gap-x-6 gap-y-4 border-t border-[#E5E7EB] pt-5 sm:grid-cols-2 lg:mt-10">
              <div>
                <dt className="font-mono-meta text-xs text-[#4B5563]">Fokus Teknis</dt>
                <dd className="mt-1 text-sm font-medium text-[#111827]">
                  TypeScript, React, NestJS, Laravel, PostgreSQL, MySQL, CPS &amp; GCP
                </dd>
              </div>
              <div>
                <dt className="font-mono-meta text-xs text-[#4B5563]">Kontak Langsung</dt>
                <dd className="mt-1 text-sm font-medium text-[#111827]">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="underline decoration-[#D1D5DB] underline-offset-4 hover:decoration-[#1E3A8A] hover:text-[#1E3A8A] transition-colors"
                  >
                    {PROFILE.email}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-5">
            <figure className="mx-auto max-w-[320px] sm:max-w-[360px] lg:ml-auto lg:mr-0 lg:max-w-[380px]">
              <div className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#F3F4F6] aspect-[4/5]">
                <img
                  src={PROFILE.photo.src}
                  alt={PROFILE.photo.alt}
                  width={PROFILE.photo.width}
                  height={PROFILE.photo.height}
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <figcaption className="mt-2.5 flex items-center justify-between gap-2 text-xs text-[#4B5563]">
                <span className="font-medium text-[#111827]">{PROFILE.name}, S.T.</span>
                <span className="font-mono-meta">Unila / Teknik Informatika</span>
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="mt-10 lg:mt-12 border-t border-b border-[#E5E7EB] bg-white rounded-xl">
          <dl className="grid grid-cols-1 divide-y divide-[#E5E7EB] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {TRACK_RECORD.map((item, idx) => (
              <div
                key={item.label}
                className={`p-5 sm:p-6 ${
                  idx >= 2 ? 'sm:border-t sm:border-[#E5E7EB] lg:border-t-0' : ''
                } ${idx % 2 === 1 ? 'sm:border-l sm:border-[#E5E7EB] lg:border-l-0' : ''}`}
              >
                <dt className="font-mono-meta text-xs font-medium text-[#4B5563]">{item.label}</dt>
                <dd className="mt-1.5">
                  <span className="block text-xl font-bold tracking-tight text-[#0F172A]">
                    {item.value}
                  </span>
                  <span className="mt-1.5 block text-xs leading-relaxed text-[#4B5563]">
                    {item.detail}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
