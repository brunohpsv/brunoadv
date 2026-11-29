import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const BG_IMAGE_URL =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260729_022513_486985a2-ac8c-4278-91a8-071dcd9fcaff.png&w=1280&q=85';

const PORTRAIT_IMAGE_URL =
  'https://stone-expand-60400629.figma.site/_assets/v11/8da570354e86aa0d44ac3e4aa335a72c8e750d68.png';

const NAV_LINKS = ['Story', 'Jobs', 'Message'] as const;
const SOCIAL_LINKS = ['Instagram', 'TikTok', 'YouTube'] as const;

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <section className="relative h-[100dvh] w-full overflow-hidden bg-[#0e0e0e] font-hn text-cream">
      {/* Background image (full-bleed, behind everything) */}
      <img
        src={BG_IMAGE_URL}
        alt=""
        referrerPolicy="no-referrer"
        className="anim-fade-in absolute inset-0 h-full w-full object-cover"
      />

      {/* Marquee name (z-10, behind front portrait cutout) */}
      <div
        className="anim-fade-up pointer-events-none absolute inset-x-0 top-[16vh] z-10 overflow-hidden sm:top-[14vh]"
        style={{ animationDelay: '500ms' }}
      >
        <div className="marquee flex w-max whitespace-nowrap font-hn text-[16vh] leading-none text-cream sm:text-[26vh]">
          <span className="pr-[6vw]">Marcus &mdash; Bennet&nbsp;</span>
          <span className="pr-[6vw]" aria-hidden="true">
            Marcus &mdash; Bennet&nbsp;
          </span>
        </div>
      </div>

      {/* Front portrait cutout (z-20, above marquee, pointer-events none) */}
      <img
        src={PORTRAIT_IMAGE_URL}
        alt="Portrait"
        referrerPolicy="no-referrer"
        className="anim-rise-in pointer-events-none absolute inset-0 z-20 h-full w-full object-cover"
        style={{ animationDelay: '300ms' }}
      />

      {/* Header (z-30) */}
      <header className="absolute inset-x-0 top-0 z-30 flex items-start justify-between px-6 pt-6 sm:px-10 sm:pt-8">
        <a
          href="#"
          className="anim-fade-up font-hn text-lg tracking-wide text-cream transition-opacity duration-300 hover:opacity-60"
          style={{ animationDelay: '800ms' }}
        >
          Marcus
        </a>

        {/* Desktop navigation & social cluster */}
        <div className="hidden items-start gap-16 sm:flex lg:gap-24">
          <span
            className="anim-fade-up text-sm text-cream"
            style={{ animationDelay: '900ms' }}
          >
            2025
          </span>

          <nav aria-label="Site Index" className="flex flex-col gap-0.5 text-sm">
            {NAV_LINKS.map((item, i) => (
              <a
                key={item}
                href="#"
                className="anim-fade-up text-cream transition-opacity duration-300 hover:opacity-60"
                style={{ animationDelay: `${1000 + i * 80}ms` }}
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-0.5 text-sm">
            {SOCIAL_LINKS.map((item, i) => (
              <a
                key={item}
                href="#"
                className="anim-fade-up text-cream transition-opacity duration-300 hover:opacity-60"
                style={{ animationDelay: `${1150 + i * 80}ms` }}
              >
                {item}
              </a>
            ))}
          </div>
        </div>

        {/* Mobile hamburger button (sm:hidden) */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          className="anim-fade-up relative z-50 flex h-10 w-10 items-center justify-center sm:hidden"
          style={{ animationDelay: '900ms' }}
        >
          <span className="relative h-4 w-6">
            <span
              className={`absolute left-0 top-0 block h-0.5 w-full bg-cream transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
                menuOpen ? 'translate-y-[7px] rotate-45' : ''
              }`}
            />
            <span
              className={`absolute left-0 top-1/2 block h-0.5 w-full -translate-y-1/2 bg-cream transition-opacity duration-300 ${
                menuOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`absolute bottom-0 left-0 block h-0.5 w-full bg-cream transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
                menuOpen ? '-translate-y-[7px] -rotate-45' : ''
              }`}
            />
          </span>
        </button>
      </header>

      {/* Horizontal cream rule (z-10) */}
      <div
        className="anim-line absolute inset-x-6 bottom-[5.5rem] z-10 h-0.5 bg-cream sm:inset-x-10 sm:bottom-28"
        style={{ animationDelay: '1200ms' }}
      />

      {/* Footer (z-30 mobile, sm:z-10 desktop) */}
      <footer className="absolute inset-x-0 bottom-0 z-30 flex items-end justify-between px-6 pb-5 font-hn text-xs leading-relaxed text-cream sm:z-10 sm:px-10 sm:pb-8 sm:text-sm">
        <div className="anim-fade-up" style={{ animationDelay: '1400ms' }}>
          <p>Visuals Composer</p>
          <p>Digital Crafter</p>
          <p>Obsessed by The Office</p>
        </div>

        <div
          className="anim-fade-up text-right"
          style={{ animationDelay: '1550ms' }}
        >
          <p>A homage to</p>
          <p>Marcus Holloway</p>
        </div>
      </footer>

      {/* Mobile drawer (sm:hidden, z-40) */}
      <div
        className={`fixed inset-0 z-40 sm:hidden ${
          menuOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
        aria-hidden={!menuOpen}
      >
        {/* Backdrop */}
        <div
          onClick={() => setMenuOpen(false)}
          className={`fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-500 ${
            menuOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Panel */}
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className={`fixed inset-y-0 right-0 z-40 flex w-[80%] max-w-sm flex-col justify-center bg-[#141414] px-8 py-10 text-cream transition-transform duration-[600ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
            menuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            style={{ transitionDelay: menuOpen ? '300ms' : '0ms' }}
            className={`absolute right-6 top-6 z-50 flex h-10 w-10 items-center justify-center text-cream transition-all duration-300 hover:opacity-60 ${
              menuOpen ? 'rotate-0 opacity-100' : 'rotate-90 opacity-0'
            }`}
          >
            <X size={26} strokeWidth={1.5} />
          </button>

          <div className="flex flex-col gap-12">
            {/* Site Index */}
            <div>
              <p
                style={{ transitionDelay: menuOpen ? '250ms' : '0ms' }}
                className={`mb-4 text-xs uppercase tracking-[0.2em] text-cream/50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-4 opacity-0'
                }`}
              >
                Site Index
              </p>
              <nav aria-label="Site Index" className="flex flex-col gap-2">
                {NAV_LINKS.map((item, i) => (
                  <a
                    key={item}
                    href="#"
                    onClick={() => setMenuOpen(false)}
                    style={{
                      transitionDelay: menuOpen ? `${300 + i * 80}ms` : '0ms',
                    }}
                    className={`text-4xl text-cream transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-60 ${
                      menuOpen
                        ? 'translate-y-0 opacity-100'
                        : 'translate-y-6 opacity-0'
                    }`}
                  >
                    {item}
                  </a>
                ))}
              </nav>
            </div>

            {/* Find Me */}
            <div>
              <p
                style={{ transitionDelay: menuOpen ? '500ms' : '0ms' }}
                className={`mb-4 text-xs uppercase tracking-[0.2em] text-cream/50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-4 opacity-0'
                }`}
              >
                Find Me
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {SOCIAL_LINKS.map((item, i) => (
                  <a
                    key={item}
                    href="#"
                    onClick={() => setMenuOpen(false)}
                    style={{
                      transitionDelay: menuOpen ? `${550 + i * 60}ms` : '0ms',
                    }}
                    className={`text-sm text-cream transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-60 ${
                      menuOpen
                        ? 'translate-y-0 opacity-100'
                        : 'translate-y-4 opacity-0'
                    }`}
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
