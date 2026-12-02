import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { REGION_LABEL } from '../config/regionConfig';
import { NAV_LINKS } from '../data/content';

interface HeaderProps {
  onOpenConsultation: (contextTitle?: string) => void;
}

export function BrandLogo({
  showRegion = false,
  size = 'md',
}: {
  showRegion?: boolean;
  size?: 'md' | 'lg';
}) {
  return (
    <div className="inline-flex items-center gap-3.5 shrink-0">
      <a
        href="#top"
        className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F25C05] rounded-md"
        aria-label="DD-Company — На главную"
      >
        <img
          src="/images/dd/logo-white.png.webp"
          alt="DD-Company"
          referrerPolicy="no-referrer"
          className={`w-auto object-contain ${size === 'lg' ? 'h-10 sm:h-11' : 'h-8 sm:h-9'}`}
        />
      </a>

      {showRegion && (
        <>
          <span aria-hidden="true" className="hidden sm:block h-5 w-px bg-white/15 shrink-0" />
          <span className="hidden sm:inline-block text-xs font-medium text-slate-300 whitespace-nowrap shrink-0">
            {REGION_LABEL}
          </span>
        </>
      )}
    </div>
  );
}

export function Header({ onOpenConsultation }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - doc.clientHeight;
      if (scrollable <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0C1018]/92 backdrop-blur-xl border-b border-white/[0.08]">
      {/* Single crisp navigation row */}
      <div className="mx-auto flex h-16 sm:h-[74px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <BrandLogo showRegion />

        {/* Desktop Nav */}
        <nav
          aria-label="Основная навигация"
          className="hidden xl:flex items-center gap-6 text-[13px] font-medium text-slate-300"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white after:absolute after:-bottom-0.5 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#F25C05] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Contact & Primary CTA */}
        <div className="hidden md:flex items-center gap-4 shrink-0">
          <a
            href="tel:+375296532837"
            className="inline-flex items-center gap-2 text-sm font-bold tabular-nums text-white transition-colors hover:text-[#FF8A4C] whitespace-nowrap shrink-0"
          >
            <Phone className="h-4 w-4 text-[#F25C05] shrink-0" />
            <span>+375 (29) 653-28-37</span>
          </a>
          <button
            type="button"
            onClick={() => onOpenConsultation('Бесплатная консультация инженера')}
            className="btn-ember inline-flex min-h-[42px] items-center justify-center rounded-lg px-4 py-2 text-xs sm:text-[13px] font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F25C05] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Бесплатная консультация
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <a
            href="tel:+375296532837"
            aria-label="Позвонить +375 (29) 653-28-37"
            className="btn-ember inline-flex h-11 w-11 items-center justify-center rounded-lg text-white"
          >
            <Phone className="h-5 w-5" />
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-white transition-colors hover:bg-white/10 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Tablet Menu Trigger (md to xl) */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'Закрыть меню навигации' : 'Открыть меню навигации'}
          aria-expanded={mobileMenuOpen}
          className="hidden md:inline-flex xl:hidden h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-white transition-colors hover:bg-white/10 cursor-pointer shrink-0"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Subtle copper scroll progress hairline */}
      <div aria-hidden="true" className="h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-[#E65100] via-[#F25C05] to-[#FF924C] transition-[width] duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Collapsible Mobile / Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-white/10 bg-[#0C1018] px-4 py-5 sm:px-6">
          <div className="mb-3.5 text-xs font-medium text-slate-400 sm:hidden">{REGION_LABEL}</div>

          <nav aria-label="Мобильная навигация" className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg border border-white/10 bg-white/[0.03] px-3.5 text-sm font-medium text-slate-100 transition-colors hover:border-[#F25C05]/50 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 flex flex-col gap-3 border-t border-white/10 pt-4">
            <a
              href="tel:+375296532837"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 text-sm font-bold tabular-nums text-white"
            >
              <Phone className="h-4 w-4 text-[#F25C05]" />
              <span>+375 (29) 653-28-37</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation('Бесплатная консультация инженера');
              }}
              className="btn-ember inline-flex min-h-[46px] w-full items-center justify-center rounded-lg px-4 text-sm font-bold text-white cursor-pointer"
            >
              Бесплатная консультация
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
