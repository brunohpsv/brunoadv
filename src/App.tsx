import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

const BG_IMAGE_URL =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260729_022513_486985a2-ac8c-4278-91a8-071dcd9fcaff.png&w=1280&q=85';

const PORTRAIT_IMAGE_URL = `${import.meta.env.BASE_URL}assets/portrait-man.png`;

const NAV_LINKS = [
  { id: 'history', label: 'História' },
  { id: 'specialties', label: 'Especialidades' },
  { id: 'studies', label: 'Estudos' },
] as const;

const SPECIALTIES = [
  {
    title: 'Direito Civil',
    description:
      'Relações privadas, contratos, obrigações e proteção dos direitos presentes no cotidiano.',
  },
  {
    title: 'Direito Digital',
    description:
      'Desafios jurídicos da tecnologia, da proteção de dados e das relações no ambiente digital.',
  },
  {
    title: 'Direito Empresarial',
    description:
      'Organização dos negócios, relações societárias e instrumentos jurídicos da atividade empresarial.',
  },
  {
    title: 'Direito Penal',
    description:
      'Estudo das normas penais, das garantias fundamentais e dos caminhos do processo penal.',
  },
  {
    title: 'Direito Agrário',
    description:
      'Relações jurídicas do campo, propriedade rural, contratos agrários e função social da terra.',
  },
] as const;

const STUDY_GROUPS = [
  {
    title: 'Fundamentos',
    disciplines: [
      'Introdução ao Estudo do Direito',
      'Teoria Geral do Direito',
      'Filosofia do Direito',
      'Sociologia Jurídica',
    ],
  },
  {
    title: 'Direito Público',
    disciplines: [
      'Direito Constitucional',
      'Direito Administrativo',
      'Direito Tributário',
      'Direito Financeiro',
      'Direito Ambiental',
    ],
  },
  {
    title: 'Relações privadas',
    disciplines: [
      'Direito Civil',
      'Direito Empresarial',
      'Direito do Consumidor',
      'Direito Agrário',
      'Propriedade Intelectual',
    ],
  },
  {
    title: 'Justiça e processo',
    disciplines: [
      'Direito Penal',
      'Processo Penal',
      'Processo Civil',
      'Direito do Trabalho',
      'Processo do Trabalho',
    ],
  },
  {
    title: 'Direitos e sociedade',
    disciplines: [
      'Direito Digital e Proteção de Dados',
      'Direitos Humanos',
      'Direito Internacional Público e Privado',
      'Direito Previdenciário',
      'Direito Eleitoral',
      'Criminologia',
    ],
  },
] as const;

type ActivePanel = 'history' | 'specialties' | 'studies' | null;
type SlideDirection = 'from-left' | 'from-right';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activePanel, setActivePanel] = useState<ActivePanel>(null);
  const [specialtyIndex, setSpecialtyIndex] = useState(0);
  const [slideDirection, setSlideDirection] =
    useState<SlideDirection>('from-right');
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    document.body.style.overflow = menuOpen || activePanel ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen, activePanel]);

  useEffect(() => {
    if (!menuOpen && !activePanel) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        setActivePanel(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen, activePanel]);

  useEffect(() => {
    if (activePanel) panelRef.current?.focus();
  }, [activePanel]);

  const openPanel = (panel: Exclude<ActivePanel, null>) => {
    setActivePanel(panel);
    setMenuOpen(false);
    if (panel === 'specialties') setSpecialtyIndex(0);
  };

  const moveSpecialty = (direction: -1 | 1) => {
    setSlideDirection(direction > 0 ? 'from-right' : 'from-left');
    setSpecialtyIndex(
      (current) =>
        (current + direction + SPECIALTIES.length) % SPECIALTIES.length,
    );
  };

  const selectedSpecialty = SPECIALTIES[specialtyIndex];

  return (
    <>
      <main
        id="top"
        className="relative h-[100dvh] w-full overflow-hidden bg-[#0e0e0e] font-hn text-cream"
        inert={Boolean(activePanel)}
      >
        <img
          src={BG_IMAGE_URL}
          alt=""
          referrerPolicy="no-referrer"
          className="anim-fade-in absolute inset-0 h-full w-full object-cover"
        />

        <div
          className="anim-fade-up pointer-events-none absolute inset-x-0 top-[16vh] z-10 overflow-hidden sm:top-[14vh]"
          style={{ animationDelay: '500ms' }}
        >
          <div className="marquee flex w-max whitespace-nowrap font-hn text-[16vh] leading-none text-cream sm:text-[26vh]">
            <span className="pr-[6vw]">Bruno - Jurídico&nbsp;</span>
            <span className="pr-[6vw]" aria-hidden="true">
              Bruno - Jurídico&nbsp;
            </span>
          </div>
        </div>

        <img
          src={PORTRAIT_IMAGE_URL}
          alt="Bruno Henrique - HPSV"
          referrerPolicy="no-referrer"
          className="anim-rise-in pointer-events-none absolute inset-0 z-20 h-full w-full object-cover"
          style={{ animationDelay: '300ms' }}
        />

        <header className="absolute inset-x-0 top-0 z-30 flex items-start justify-between px-6 pt-6 sm:px-10 sm:pt-8">
          <a
            href="#top"
            className="anim-fade-up whitespace-nowrap font-hn text-sm tracking-wide text-cream transition-opacity duration-300 hover:opacity-60 sm:text-lg"
            style={{ animationDelay: '800ms' }}
          >
            Bruno Henrique - HPSV
          </a>

          <nav
            aria-label="Navegação principal"
            className="hidden flex-col gap-0.5 text-sm sm:flex"
          >
            {NAV_LINKS.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => openPanel(item.id)}
                className="anim-fade-up text-left text-cream transition-opacity duration-300 hover:opacity-60"
                style={{ animationDelay: `${900 + index * 80}ms` }}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </header>

        <button
          type="button"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
          className="anim-fade-up absolute right-6 top-6 z-50 flex h-10 w-10 items-center justify-center sm:hidden"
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

        <div
          className="anim-line absolute inset-x-6 bottom-[5.5rem] z-10 h-0.5 bg-cream sm:inset-x-10 sm:bottom-28"
          style={{ animationDelay: '1200ms' }}
        />

        <footer className="absolute inset-x-0 bottom-0 z-30 flex items-end justify-between px-6 pb-5 font-hn text-xs leading-relaxed text-cream sm:z-10 sm:px-10 sm:pb-8 sm:text-sm">
          <div className="anim-fade-up" style={{ animationDelay: '1400ms' }}>
            <p>Direito Civil</p>
            <p>Direito Digital</p>
            <p>Direito Empresarial</p>
          </div>

          <div
            className="anim-fade-up text-right"
            style={{ animationDelay: '1550ms' }}
          >
            <p>Direito Penal</p>
            <p>Direito Agrário</p>
          </div>
        </footer>

        <div
          className={`fixed inset-0 z-40 sm:hidden ${
            menuOpen ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
          inert={!menuOpen}
        >
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Fechar menu"
            className={`fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-500 ${
              menuOpen ? 'opacity-100' : 'opacity-0'
            }`}
          />

          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação"
            className={`fixed inset-y-0 right-0 z-40 flex w-[82%] max-w-sm flex-col justify-center bg-[#141414]/95 px-8 py-10 text-cream backdrop-blur-xl transition-transform duration-[600ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
              menuOpen ? 'translate-x-0' : 'translate-x-full'
            }`}
          >
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Fechar menu"
              className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center text-cream transition-opacity hover:opacity-60"
            >
              <X size={26} strokeWidth={1.5} />
            </button>

            <p className="mb-5 text-xs uppercase tracking-[0.2em] text-cream/50">
              Navegação
            </p>
            <nav aria-label="Navegação principal" className="flex flex-col gap-3">
              {NAV_LINKS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openPanel(item.id)}
                  className="text-left text-3xl text-cream transition-opacity hover:opacity-60"
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </aside>
        </div>
      </main>

      {activePanel && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center px-4 py-6 sm:px-8">
          <button
            type="button"
            onClick={() => setActivePanel(null)}
            aria-label="Fechar painel"
            className="panel-backdrop absolute inset-0 bg-black/70 backdrop-blur-md"
          />

          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="panel-title"
            ref={panelRef}
            tabIndex={-1}
            className={`glass-panel panel-enter relative w-full overflow-y-auto rounded-2xl border border-white/20 text-cream shadow-2xl shadow-black/50 ${
              activePanel === 'history'
                ? 'max-w-3xl'
                : activePanel === 'specialties'
                  ? 'max-w-5xl'
                  : 'max-w-5xl'
            }`}
          >
            <button
              type="button"
              onClick={() => setActivePanel(null)}
              aria-label="Fechar painel"
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/20 text-cream transition-colors hover:bg-white/15 sm:right-6 sm:top-6"
            >
              <X size={22} strokeWidth={1.5} />
            </button>

            {activePanel === 'history' && (
              <div className="max-h-[88dvh] overflow-y-auto p-7 pr-16 sm:p-12 sm:pr-20">
                <p className="mb-3 text-xs uppercase tracking-[0.24em] text-cream/60">
                  Bruno Henrique - HPSV
                </p>
                <h1
                  id="panel-title"
                  className="mb-7 text-3xl font-medium sm:text-5xl"
                >
                  Minha história jurídica
                </h1>
                <div className="space-y-5 text-base leading-relaxed text-cream/85 sm:text-lg">
                  <p>
                    Minha aproximação com o Direito nasceu do desejo de
                    compreender como as leis organizam a vida em sociedade e
                    ajudam a proteger direitos. Esse interesse se transformou
                    em uma caminhada de estudo, responsabilidade e busca por
                    soluções justas.
                  </p>
                  <p>
                    Meu olhar jurídico percorre diferentes áreas — do Direito
                    Civil e Empresarial ao Penal, Digital e Agrário — com a
                    convicção de que cada caso merece atenção, clareza e uma
                    análise cuidadosa.
                  </p>
                  <p>
                    Acredito que o Direito se constrói com conhecimento,
                    ética, escuta e respeito às pessoas. É com esse propósito
                    que sigo ampliando meus estudos e minha contribuição para
                    uma sociedade mais justa.
                  </p>
                </div>
              </div>
            )}

            {activePanel === 'specialties' && (
              <div className="max-h-[88dvh] overflow-y-auto p-5 pt-16 sm:p-8 sm:pt-10">
                <div className="mb-5 sm:mb-7">
                  <p className="mb-2 text-xs uppercase tracking-[0.24em] text-cream/60">
                    Áreas de atuação
                  </p>
                  <h1 id="panel-title" className="text-3xl font-medium sm:text-4xl">
                    Especialidades
                  </h1>
                </div>

                <div className="grid overflow-hidden rounded-xl border border-white/15 bg-white/[0.04] sm:grid-cols-[0.85fr_1.15fr]">
                  <div className="relative min-h-56 overflow-hidden bg-white sm:min-h-[390px]">
                    <img
                      src={PORTRAIT_IMAGE_URL}
                      alt="Bruno Henrique - HPSV"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </div>

                  <div className="flex min-h-[300px] flex-col justify-between p-6 sm:min-h-[390px] sm:p-9">
                    <div
                      key={selectedSpecialty.title}
                      className={`specialty-${slideDirection}`}
                    >
                      <p className="mb-3 text-xs uppercase tracking-[0.2em] text-cream/55">
                        {String(specialtyIndex + 1).padStart(2, '0')} /{' '}
                        {String(SPECIALTIES.length).padStart(2, '0')}
                      </p>
                      <h2 className="mb-5 text-2xl font-medium sm:text-4xl">
                        {selectedSpecialty.title}
                      </h2>
                      <p className="max-w-md text-base leading-relaxed text-cream/75 sm:text-lg">
                        {selectedSpecialty.description}
                      </p>
                    </div>

                    <div className="mt-8 flex items-center justify-between gap-4">
                      <div className="flex gap-2" aria-label="Selecionar área">
                        {SPECIALTIES.map((specialty, index) => (
                          <button
                            key={specialty.title}
                            type="button"
                            onClick={() => {
                              setSlideDirection(
                                index > specialtyIndex
                                  ? 'from-right'
                                  : 'from-left',
                              );
                              setSpecialtyIndex(index);
                            }}
                            aria-label={`Mostrar ${specialty.title}`}
                            aria-current={
                              index === specialtyIndex ? 'true' : undefined
                            }
                            className={`h-1.5 rounded-full transition-all ${
                              index === specialtyIndex
                                ? 'w-7 bg-cream'
                                : 'w-1.5 bg-cream/35 hover:bg-cream/70'
                            }`}
                          />
                        ))}
                      </div>

                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => moveSpecialty(-1)}
                          aria-label="Especialidade anterior"
                          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 transition-colors hover:bg-white/10"
                        >
                          <ChevronLeft size={20} />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveSpecialty(1)}
                          aria-label="Próxima especialidade"
                          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 transition-colors hover:bg-white/10"
                        >
                          <ChevronRight size={20} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activePanel === 'studies' && (
              <div className="max-h-[88dvh] overflow-y-auto p-7 pr-16 sm:p-10 sm:pr-20">
                <p className="mb-3 text-xs uppercase tracking-[0.24em] text-cream/60">
                  Formação contínua
                </p>
                <h1
                  id="panel-title"
                  className="mb-3 text-3xl font-medium sm:text-5xl"
                >
                  Estudos do Direito
                </h1>
                <p className="mb-8 max-w-3xl text-sm leading-relaxed text-cream/70 sm:text-base">
                  Um panorama de disciplinas e campos jurídicos que ajudam a
                  compreender o Direito e suas relações com a sociedade.
                </p>

                <div className="grid gap-3 sm:grid-cols-2">
                  {STUDY_GROUPS.map((group) => (
                    <article
                      key={group.title}
                      className="rounded-xl border border-white/10 bg-white/[0.06] p-5"
                    >
                      <h2 className="mb-3 text-lg font-medium text-cream">
                        {group.title}
                      </h2>
                      <ul className="space-y-2 text-sm leading-relaxed text-cream/70">
                        {group.disciplines.map((discipline) => (
                          <li key={discipline}>{discipline}</li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </section>
        </div>
      )}
    </>
  );
}
