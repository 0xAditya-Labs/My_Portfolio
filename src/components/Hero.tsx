import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Download, Trophy } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

interface BreadthPillar {
  id: string;
  label: string;
  proof: string;
}

const breadthPillars: BreadthPillar[] = [
  {
    id: "backend",
    label: "Backend",
    proof: "Backend · Sharded caching · 35ms p95",
  },
  {
    id: "genai",
    label: "GenAI",
    proof: "GenAI · LangGraph RAG · −69% latency",
  },
  {
    id: "systems",
    label: "Systems",
    proof: "Systems · C++ LRU · 160k+ QPS",
  },
  {
    id: "frontend",
    label: "Frontend",
    proof: "Frontend · React · 60fps UI",
  },
  {
    id: "cp",
    label: "CP",
    proof: "CP · 1,500+ solved · LC Knight",
  },
];

const DEFAULT_BASE_PROOF = "Concurrency · Fault tolerance · Scale";

const Hero = () => {
  const { ref: heroRef, isVisible: heroVisible } = useScrollAnimation();
  const [activePillar, setActivePillar] = useState<string | null>(null);

  const selectedPillar = breadthPillars.find((p) => p.id === activePillar);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={heroRef}
      className="flex-1 min-h-0 bg-transparent relative overflow-hidden pt-[68px] sm:pt-20 lg:pt-16 pb-0 flex flex-col justify-end"
    >
      {/* Desktop Landscape Directional Studio Key Light emitted straight down over the center portrait */}
      <div
        className="hero-desktop-stage pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[580px] h-[88%] z-0 opacity-0 dark:opacity-100"
        style={{
          background:
            "radial-gradient(ellipse 56% 72% at 50% 0%, rgba(255,255,255,0.18) 0%, rgba(226,232,240,0.06) 46%, transparent 82%)",
          clipPath: "polygon(30% 0%, 70% 0%, 100% 100%, 0% 100%)",
        }}
        aria-hidden="true"
      />
      <div
        className="hero-desktop-stage pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[740px] h-[88%] z-0 dark:opacity-0"
        style={{
          background:
            "radial-gradient(ellipse 36% 78% at 50% 6%, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.65) 40%, rgba(15,23,42,0.045) 68%, transparent 90%)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto w-full h-full px-5 sm:px-6 flex-1 min-h-0 flex flex-col justify-between relative z-10">
        {/* ================= MOBILE & PORTRAIT TABLET STAGE ================= */}
        <div className={`hero-mobile-stage flex-col justify-between flex-1 min-h-0 pt-2 sm:pt-4 ${heroVisible ? "scroll-animate" : ""}`}>
          {/* Top Identity & Actions (Left-aligned editorial rhythm matching desktop) */}
          <div className="w-full max-w-2xl mx-auto flex flex-col items-start shrink-0">
            <h1 className="tracking-tight leading-none">
              <span className="block text-lg sm:text-2xl md:text-3xl font-medium text-muted-foreground mb-1 sm:mb-1.5">
                Hi, I&apos;m
              </span>
              <span className="block text-[2.35rem] sm:text-5xl md:text-6xl font-bold tracking-[-0.03em] text-foreground">
                Aditya Chauhan
              </span>
            </h1>

            <div className="mt-3 sm:mt-4 pl-3 border-l-2 border-foreground/70">
              <p className="font-backend text-xs sm:text-sm md:text-base font-semibold uppercase tracking-[0.14em] text-foreground/85">
                A Software Engineer
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-3.5 sm:pt-5">
              <Button
                size="sm"
                className="rounded-full gap-1.5 px-5 h-9 sm:h-10 text-xs sm:text-sm font-semibold btn-premium-shine shadow-sm cursor-pointer"
                onClick={() => window.open("/Aditya_Chauhan_Resume.pdf", "_blank")}
              >
                View Resume
                <Download className="w-3.5 h-3.5" />
              </Button>

              <Button
                variant="outline"
                size="sm"
                className="rounded-full gap-1 px-3.5 h-9 sm:h-10 text-xs sm:text-sm font-medium border border-foreground/20 bg-background/80 text-foreground hover:bg-foreground hover:text-background transition-colors cursor-pointer"
                onClick={() => scrollToSection("projects")}
              >
                View Projects
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>

              <Button
                variant="outline"
                size="sm"
                className="rounded-full gap-1 px-3.5 h-9 sm:h-10 text-xs sm:text-sm font-medium border border-foreground/20 bg-background/80 text-foreground hover:bg-foreground hover:text-background transition-colors cursor-pointer"
                onClick={() => scrollToSection("coding-dashboard")}
              >
                CP Skills
                <Trophy className="w-3.5 h-3.5" />
              </Button>
            </div>

            {/* Compact Focus Line on Taller Phones / Tablets (hidden automatically when screen height is short) */}
            <div className="hidden [@media(min-height:760px)]:flex flex-wrap items-center gap-x-2 gap-y-1 mt-4 pt-3 border-t border-border/60 w-full text-[11px] sm:text-xs font-mono text-muted-foreground">
              <span className="font-semibold text-foreground uppercase tracking-wider">Distributed Systems</span>
              <span className="text-border">&middot;</span>
              <span>Backend</span>
              <span className="text-border">&middot;</span>
              <span>GenAI</span>
              <span className="text-border">&middot;</span>
              <span>Systems</span>
              <span className="text-border">&middot;</span>
              <span>Frontend</span>
              <span className="text-border">&middot;</span>
              <span>CP</span>
            </div>
          </div>

          {/* Large Portrait Fills Remaining Viewport Cleanly Above Strip */}
          <div className="relative flex items-end justify-center w-full flex-1 min-h-0 pt-2 overflow-hidden">
            {/* Local Overhead Studio Key Light strictly behind portrait */}
            <div
              className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[320px] sm:w-[420px] h-full z-0 opacity-0 dark:opacity-100"
              style={{
                background:
                  "radial-gradient(ellipse 56% 72% at 50% 0%, rgba(255,255,255,0.16) 0%, rgba(226,232,240,0.05) 46%, transparent 82%)",
                clipPath: "polygon(30% 0%, 70% 0%, 100% 100%, 0% 100%)",
              }}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[380px] sm:w-[480px] h-full z-0 dark:opacity-0"
              style={{
                background:
                  "radial-gradient(ellipse 36% 78% at 50% 6%, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.65) 40%, rgba(15,23,42,0.04) 68%, transparent 90%)",
              }}
              aria-hidden="true"
            />

            {/* Grounded Contact Shadow */}
            <div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[56%] max-w-[300px] h-4 bg-slate-900/25 dark:bg-black/85 blur-md rounded-full pointer-events-none z-0"
              aria-hidden="true"
            />

            <img
              src="/Aditya-PFP-dark-blue-tranparent-shirt.webp"
              alt="Aditya Chauhan"
              fetchPriority="high"
              loading="eager"
              decoding="async"
              className="relative z-10 h-full max-h-[480px] sm:max-h-[540px] w-auto max-w-none object-contain object-bottom scale-[1.06] origin-bottom select-none pointer-events-none drop-shadow-[6px_14px_20px_rgba(15,23,42,0.18)] dark:drop-shadow-[6px_16px_24px_rgba(0,0,0,0.82)]"
            />

            {/* Bare Mouse + Scroll to explore more cleanly below */}
            <button
              type="button"
              onClick={() => scrollToSection("about")}
              aria-label="Scroll to explore more"
              className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-20 inline-flex flex-col items-center gap-1 text-white/90 hover:text-white transition-opacity duration-200 cursor-pointer whitespace-nowrap drop-shadow-[0_1px_5px_rgba(0,0,0,0.95)]"
            >
              <span className="w-[14px] h-[21px] rounded-full border border-white/85 flex justify-center pt-1">
                <span className="w-0.5 h-1.5 rounded-full bg-white animate-mouse-wheel" />
              </span>
              <span className="text-[10.5px] font-medium tracking-wide">
                Scroll to explore more
              </span>
            </button>
          </div>
        </div>

        {/* ================= DESKTOP LANDSCAPE 3-COLUMN STAGE ================= */}
        <div className="hero-desktop-stage grid-cols-12 gap-4 items-stretch flex-1 min-h-0">
          {/* LEFT COLUMN: Cohesive spacing (never rips apart on tall monitors) */}
          <div className={`hero-desktop-left relative z-20 col-span-5 flex flex-col justify-center gap-9 xl:gap-12 pb-6 ${heroVisible ? "scroll-animate" : ""}`}>
            <h1 className="tracking-tight leading-none overflow-visible">
              <span className="block text-3xl font-medium text-muted-foreground mb-2">
                Hi, I&apos;m
              </span>
              <span className="block text-[3.35rem] xl:text-[4.2rem] 2xl:text-[4.5rem] font-bold tracking-[-0.03em] text-foreground whitespace-nowrap">
                Aditya Chauhan
              </span>
            </h1>

            {/* Software Engineer + Resume + Projects/CP below */}
            <div>
              <div className="pl-3.5 border-l-2 border-foreground/70 mb-5">
                <p className="font-backend text-base xl:text-[17px] font-semibold uppercase tracking-[0.14em] text-foreground/85">
                  A Software Engineer
                </p>
              </div>

              <div className="flex flex-col items-start gap-3">
                <Button
                  size="lg"
                  className="rounded-full gap-2 px-7 py-5 h-11 text-[15px] font-semibold btn-premium-shine shadow-sm cursor-pointer"
                  onClick={() => window.open("/Aditya_Chauhan_Resume.pdf", "_blank")}
                >
                  View Resume
                  <Download className="w-4 h-4" />
                </Button>

                <div className="flex flex-wrap items-center gap-2.5">
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-full gap-1.5 px-4 h-10 text-sm font-medium border border-foreground/20 bg-background/80 text-foreground hover:bg-foreground hover:text-background hover:border-foreground transition-all duration-200 btn-premium-shine cursor-pointer"
                    onClick={() => scrollToSection("projects")}
                  >
                    View Projects
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Button>

                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-full gap-1.5 px-4 h-10 text-sm font-medium border border-foreground/20 bg-background/80 text-foreground hover:bg-foreground hover:text-background hover:border-foreground transition-all duration-200 btn-premium-shine cursor-pointer"
                    onClick={() => scrollToSection("coding-dashboard")}
                  >
                    CP Skills
                    <Trophy className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* CENTER COLUMN: Enlarged Studio-Lit Portrait Flush on Banner */}
          <div className={`hero-desktop-center col-span-3 min-h-0 flex flex-col items-center justify-end w-full ${heroVisible ? "scroll-animate scroll-animate-delay-2" : ""}`}>
            <div className="relative flex items-end justify-center w-full h-full min-h-0">
              {/* Grounded Contact Shadow */}
              <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[62%] h-5 bg-slate-900/25 dark:bg-black/85 blur-lg rounded-full pointer-events-none z-0"
                aria-hidden="true"
              />

              <img
                src="/Aditya-PFP-dark-blue-tranparent-shirt.webp"
                alt="Aditya Chauhan"
                fetchPriority="high"
                loading="eager"
                decoding="async"
                className="relative z-10 h-full max-h-[min(98%,605px)] xl:max-h-[min(99%,662px)] w-auto max-w-none object-contain object-bottom scale-[1.05] origin-bottom select-none pointer-events-none drop-shadow-[8px_18px_22px_rgba(15,23,42,0.18)] dark:drop-shadow-[8px_20px_28px_rgba(0,0,0,0.82)]"
              />

              {/* Bare Mouse with "Scroll to explore more" directly BELOW mouse */}
              <button
                type="button"
                onClick={() => scrollToSection("about")}
                aria-label="Scroll to explore more"
                className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-20 inline-flex flex-col items-center gap-1 text-white/90 hover:text-white transition-opacity duration-200 cursor-pointer whitespace-nowrap group drop-shadow-[0_1px_5px_rgba(0,0,0,0.95)]"
              >
                <span className="w-[15px] h-[22px] rounded-full border border-white/85 flex justify-center pt-1">
                  <span className="w-0.5 h-1.5 rounded-full bg-white animate-mouse-wheel" />
                </span>
                <span className="text-[11px] font-medium tracking-wide opacity-90 group-hover:opacity-100">
                  Scroll to explore more
                </span>
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: T-Shape (hidden gracefully on super-short height viewports) */}
          <div className={`hero-t-diagram-col relative z-20 col-span-4 flex flex-col justify-center pb-8 ${heroVisible ? "scroll-animate scroll-animate-delay-1" : ""}`}>
            <div
              className="w-full max-w-[470px] ml-auto mr-0 select-none"
              onMouseLeave={() => setActivePillar(null)}
            >
              {/* Eyebrow Row */}
              <div className="flex items-center justify-between mb-3 px-1">
                <span className="font-mono text-xs sm:text-[13px] uppercase tracking-[0.2em] text-muted-foreground">
                  I love
                </span>
                <span className="font-mono text-xs text-muted-foreground/80">
                  breadth &times; depth
                </span>
              </div>

              {/* TOP BAR OF THE "T": 5 Rounded Nodes Standing Above the Stem */}
              <div className="grid grid-cols-5 gap-1.5 sm:gap-2 pb-3 border-b-2 border-foreground/20 dark:border-white/20">
                {breadthPillars.map((pillar) => {
                  const isActive = activePillar === pillar.id;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onMouseEnter={() => setActivePillar(pillar.id)}
                      onFocus={() => setActivePillar(pillar.id)}
                      onClick={() => setActivePillar(isActive ? null : pillar.id)}
                      className={`group relative flex flex-col items-center justify-center rounded-xl border px-1.5 py-3 text-center transition-all duration-200 cursor-pointer focus:outline-none ${
                        isActive
                          ? "border-blue-500/60 bg-blue-500/10 text-foreground shadow-sm"
                          : "border-border/75 bg-card/70 dark:bg-white/[0.03] text-foreground/85 hover:border-foreground/30 hover:bg-muted/60"
                      }`}
                    >
                      <span className="text-xs sm:text-[13px] font-semibold leading-tight">
                        {pillar.label}
                      </span>

                      <span
                        className={`absolute -bottom-[13px] left-1/2 -translate-x-1/2 w-[1.5px] h-2.5 transition-colors ${
                          isActive ? "bg-blue-500" : "bg-foreground/25 dark:bg-white/25"
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>

              {/* VERTICAL STEM CONNECTOR OF THE "T" */}
              <div className="flex flex-col items-center">
                <div
                  className="w-[2px] h-5 sm:h-6 bg-gradient-to-b from-foreground/35 via-blue-500/75 to-blue-500"
                  aria-hidden="true"
                />

                <div
                  onClick={() => setActivePillar(null)}
                  className="w-[92%] sm:w-[88%] rounded-2xl border border-blue-500/35 dark:border-blue-400/30 bg-card/90 dark:bg-white/[0.04] px-5 py-4 sm:py-5 text-center shadow-sm hover:border-blue-500/60 transition-colors cursor-default"
                >
                  <div className="inline-flex items-center gap-1.5 mb-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    <span className="text-[10.5px] sm:text-[11px] font-mono uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400 font-semibold">
                      Foundation &amp; Depth
                    </span>
                  </div>
                  <p className="text-base sm:text-lg xl:text-xl font-extrabold tracking-tight text-foreground uppercase">
                    Distributed Systems
                  </p>
                  <p className="text-[11px] sm:text-xs font-mono text-muted-foreground mt-1 truncate">
                    {selectedPillar ? selectedPillar.proof : DEFAULT_BASE_PROOF}
                  </p>
                </div>

                <div
                  className="w-[2px] h-4 sm:h-5 bg-gradient-to-b from-blue-500/60 to-transparent"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
