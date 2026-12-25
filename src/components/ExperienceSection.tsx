import { EXPERIENCES } from '../data/portfolio';

export function ExperienceSection() {
  return (
    <section id="pengalaman" className="section-rule py-14 sm:py-20 lg:py-24">
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <p className="font-mono-meta text-xs font-medium text-[#1E3A8A] mb-2">
                02 / Rekam Jejak
              </p>
              <h2 className="text-[clamp(1.75rem,3vw,2.25rem)] font-bold tracking-[-0.025em] text-[#111827]">
                Pengalaman &amp; Pendidikan
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                Ringkasan perjalanan dari bangku Teknik Informatika, Bangkit Academy, kerja praktik,
                hingga pengembangan sistem operasional di industri agribisnis.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ol className="divide-y divide-[#E5E7EB] border-t border-b border-[#E5E7EB]">
              {EXPERIENCES.map((item) => (
                <li
                  key={item.index}
                  className="py-6 sm:py-7 grid grid-cols-1 gap-3 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="sm:col-span-3">
                    <p className="font-mono-meta text-sm font-semibold text-[#0F172A]">
                      {item.period}
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#4B5563]">{item.type}</p>
                  </div>

                  <div className="sm:col-span-9">
                    <h3 className="text-base sm:text-lg font-bold text-[#111827] leading-snug">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#1E3A8A]">
                      {item.organization}{' '}
                      <span className="font-normal text-[#4B5563]">({item.location})</span>
                    </p>
                    <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-[#4B5563]">
                      {item.highlights.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                    {item.meta && item.meta.length > 0 && (
                      <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-3 border-t border-[#E5E7EB] pt-4 sm:grid-cols-2">
                        {item.meta.map((entry) => (
                          <div key={entry.label}>
                            <dt className="font-mono-meta text-[11px] text-[#4B5563]">
                              {entry.label}
                            </dt>
                            <dd className="mt-0.5 text-sm font-semibold text-[#111827]">
                              {entry.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
