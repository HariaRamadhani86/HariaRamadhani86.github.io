import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolio';
import { CloseIcon, MenuIcon } from './Icons';

const NAV_LINKS = [
  { href: '#proyek', label: 'Proyek' },
  { href: '#pengalaman', label: 'Pengalaman' },
  { href: '#publikasi', label: 'Publikasi' },
  { href: '#kontak', label: 'Kontak' },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#FAFAFA]/88 backdrop-blur-md border-b border-[#E5E7EB]'
          : 'bg-[#FAFAFA] border-b border-transparent'
      }`}
    >
      <div className="editorial-container flex h-16 items-center justify-between gap-4">
        <a
          href="#beranda"
          className="inline-flex min-h-[44px] items-center gap-2.5 text-[#111827] hover:text-[#1E3A8A] transition-colors"
        >
          <span className="font-mono-meta inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#0F172A] text-xs font-semibold text-white">
            HR
          </span>
          <span className="text-sm font-semibold tracking-tight">{PROFILE.name}</span>
        </a>

        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[44px] items-center px-3 text-sm font-medium text-[#4B5563] hover:text-[#111827] transition-colors rounded-lg hover:bg-[#F3F4F6]"
            >
              {item.label}
            </a>
          ))}

          <a
            href={PROFILE.cv.url}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 inline-flex min-h-[44px] items-center rounded-lg bg-[#0F172A] px-4 text-xs font-semibold text-white hover:bg-[#1E3A8A] transition-colors font-mono-meta"
          >
            Lihat CV
          </a>
        </nav>

        <button
          ref={triggerRef}
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          className="md:hidden inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-3 text-sm font-medium text-[#111827] hover:bg-[#F3F4F6] transition-colors"
        >
          {menuOpen ? <CloseIcon className="w-4 h-4" /> : <MenuIcon className="w-4 h-4" />}
          <span>Menu</span>
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Navigasi seluler"
          className="md:hidden border-t border-[#E5E7EB] bg-white px-4 py-3 animate-overlay-in"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#111827] hover:bg-[#F3F4F6] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-[#E5E7EB] pt-3">
              <a
                href={PROFILE.cv.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="flex min-h-[44px] items-center justify-center rounded-lg bg-[#0F172A] px-3 text-sm font-semibold text-white hover:bg-[#1E3A8A] transition-colors"
              >
                Lihat CV
              </a>
              <a
                href={PROFILE.cv.url}
                download={PROFILE.cv.downloadName}
                onClick={closeMenu}
                className="flex min-h-[44px] items-center justify-center rounded-lg border border-[#D1D5DB] bg-white px-3 text-sm font-semibold text-[#111827] hover:bg-[#F3F4F6] transition-colors"
              >
                Unduh CV
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
