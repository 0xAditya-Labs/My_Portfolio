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
    proof: "GenAI · LangGraph RAG · -69% latency",
  },
  {
    id: "systems",
    label: "Systems",
    proof: "Systems Engg · C++ LRU · 160k+ QPS",
  },
  {
    id: "frontend",
    label: "Frontend",
    proof: "Frontend Dev · React · 60fps UI",
  },
  {
    id: "cp",
    label: "CP",
    proof: "Competitive Prog · 1,500+ · LC Knight",
  },
];

const DEFAULT_BASE_PROOF = "Fault tolerance · Concurrency · Scale";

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
      className="flex-1 min-h-0 bg-transparent relative overflow-hidden pt-20 sm:pt-24 lg:pt-20 pb-0 flex flex-col justify-end"
    >
      {/* Single Directional Overhead Studio Key Light emitted from header directly over the portrait */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[380px] sm:w-[460px] lg:w-[540px] h-[82%] z-0 opacity-0 dark:opacity-100"
        style={{
          background:
            "radial-gradient(ellipse 52% 68% at 50% 0%, rgba(255,255,255,0.14) 0%, rgba(226,232,240,0.05) 48%, transparent 82%)",
          clipPath: "polygon(32% 0%, 68% 0%, 100% 100%, 0% 100%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[360px] sm:w-[440px] lg:w-[500px] h-[75%] z-0 dark:opacity-0"
        style={{
          background:
            "radial-gradient(ellipse 50% 65% at 50% 0%, rgba(0,0,0,0.045) 0%, rgba(0,0,0,0.015) 45%, transparent 80%)",
          clipPath: "polygon(34% 0%, 66% 0%, 96% 100%, 4% 100%)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto w-full h-full px-5 sm:px-6 flex-1 min-h-0 flex flex-col justify-end relative z-10">
        {/* Main 3-Column Stage: Left Identity | Center Portrait | Right Interactive T-Structure */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-7 lg:gap-4 items-center lg:items-stretch flex-1 min-h-0">
          {/* LEFT COLUMN: Identity, Generous Spacing & Actions */}
          <div className={`relative z-20 order-1 lg:col-span-4 flex flex-col justify-center lg:pb-8 ${heroVisible ? "scroll-animate" : ""}`}>
            <h1 className="tracking-tight leading-none">
              <span className="block text-xl sm:text-2xl md:text-[1.65rem] font-medium text-muted-foreground mb-2">
                Hi, I&apos;m
              </span>
              <span className="block text-4xl sm:text-5xl lg:text-[2.45rem] xl:text-[3.15rem] font-bold text-foreground sm:whitespace-nowrap">
                Aditya Chauhan
              </span>
            </h1>

            {/* Generous spacing + cool backendish monospace framing */}
            <div className="mt-6 sm:mt-7 pl-3.5 border-l-2 border-foreground/55">
              <p className="font-backend text-xs sm:text-sm xl:text-[15px] font-medium uppercase tracking-[0.14em] text-foreground/85">
                A Software Engineer
              </p>
            </div>

            {/* Primary Actions — Classic config with clean vertical breathing room */}
            <div className="flex flex-wrap items-center gap-3 pt-7 sm:pt-8">
              <Button
                size="lg"
                className="rounded-full gap-2 px-7 py-5 text-base font-medium btn-premium-shine shadow-sm cursor-pointer"
                onClick={() => window.open("/Aditya_Chauhan_Resume.pdf", "_blank")}
              >
                View Resume
                <Download className="w-4 h-4" />
              </Button>

              <div className="flex items-center gap-2.5">
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-full gap-1.5 px-4 py-2 text-sm font-medium border border-border/80 text-foreground hover:bg-foreground hover:text-background hover:border-foreground transition-all duration-200 btn-premium-shine cursor-pointer"
                  onClick={() => scrollToSection("projects")}
                >
                  View Projects
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>

                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-full gap-1.5 px-4 py-2 text-sm font-medium border border-border/80 text-foreground hover:bg-foreground hover:text-background hover:border-foreground transition-all duration-200 btn-premium-shine cursor-pointer"
                  onClick={() => scrollToSection("coding-dashboard")}
                >
                  CP Skills
                  <Trophy className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (order-2 on mobile, order-3 on desktop): Kinetic T-Shaped Architecture */}
          <div className={`relative z-20 order-2 lg:order-3 lg:col-span-4 flex flex-col justify-center lg:pb-8 ${heroVisible ? "scroll-animate scroll-animate-delay-1" : ""}`}>
            <div
              className="w-full max-w-[430px] mx-auto lg:ml-auto lg:mr-0 select-none"
              onMouseLeave={() => setActivePillar(null)}
            >
              {/* Eyebrow Row */}
              <div className="flex items-baseline justify-between mb-3.5 px-0.5">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  I love
                </span>
                <span className="font-mono text-[11px] text-muted-foreground/75">
                  breadth &times; depth
                </span>
              </div>

              {/* TOP HORIZONTAL SPAN (Breadth): 5 Pillars Standing Cleanly Above the Bedrock */}
              <div className="grid grid-cols-5 gap-1.5 pb-0 border-b border-border/90 relative">
                {breadthPillars.map((pillar) => {
                  const isActive = activePillar === pillar.id;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onMouseEnter={() => setActivePillar(pillar.id)}
                      onFocus={() => setActivePillar(pillar.id)}
                      onClick={() => setActivePillar(isActive ? null : pillar.id)}
                      className="group relative flex flex-col items-center justify-end pt-2 pb-2.5 cursor-pointer focus:outline-none transition-colors"
                    >
                      <span
                        className={`text-[11.5px] sm:text-xs font-medium tracking-tight transition-colors duration-200 ${
                          isActive
                            ? "text-foreground font-semibold"
                            : "text-muted-foreground group-hover:text-foreground"
                        }`}
                      >
                        {pillar.label}
                      </span>

                      {/* Minimal vertical architectural pillar bar rising from the shared plane */}
                      <span
                        className={`mt-2 w-full rounded-t-sm transition-all duration-300 ${
                          isActive
                            ? "h-1.5 bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.45)]"
                            : "h-1 bg-foreground/15 dark:bg-white/15 group-hover:bg-foreground/45"
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>

              {/* VERTICAL STEM OF THE "T": Airy Architectural Distributed Systems Pier */}
              <div className="flex flex-col items-center">
                <div
                  className={`w-[2px] h-4 transition-colors duration-300 ${
                    selectedPillar ? "bg-blue-500" : "bg-foreground/40"
                  }`}
                  aria-hidden="true"
                />

                <div
                  onClick={() => setActivePillar(null)}
                  className="w-[82%] sm:w-[76%] border-x border-b border-border/80 border-t-2 border-t-foreground/80 bg-gradient-to-b from-foreground/[0.045] via-foreground/[0.015] to-transparent dark:from-white/[0.05] dark:via-white/[0.015] dark:to-transparent px-4 py-3.5 text-center relative transition-all duration-300 cursor-default"
                >
                  <span className="block font-mono text-[9.5px] uppercase tracking-[0.22em] text-blue-600 dark:text-blue-400 font-medium">
                    Core Foundation
                  </span>
                  <p className="text-sm sm:text-base font-bold tracking-tight text-foreground mt-0.5">
                    Distributed Systems
                  </p>
                  <p className="font-mono text-[10.5px] sm:text-[11px] text-muted-foreground mt-1.5 truncate">
                    {selectedPillar ? selectedPillar.proof : DEFAULT_BASE_PROOF}
                  </p>
                </div>

                {/* Vertical Depth Continuation Plummet */}
                <div
                  className="w-px h-5 bg-gradient-to-b from-blue-500/60 to-transparent"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>

          {/* CENTER COLUMN (order-3 on mobile, order-2 on desktop): Studio-Lit Uncropped Portrait */}
          <div className={`order-3 lg:order-2 lg:col-span-4 min-h-0 flex flex-col items-center justify-end w-full ${heroVisible ? "scroll-animate scroll-animate-delay-2" : ""}`}>
            <div className="relative flex items-end justify-center w-full h-[230px] sm:h-[285px] lg:h-full min-h-0">
              {/* Grounded Contact Shadow along the seam onto the bottom banner */}
              <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[54%] h-4 bg-black/25 dark:bg-black/80 blur-md rounded-full pointer-events-none z-0"
                aria-hidden="true"
              />

              <img
                src="/Aditya-PFP-dark-blue-tranparent-shirt.webp"
                alt="Aditya Chauhan"
                fetchPriority="high"
                loading="eager"
                decoding="async"
                className="relative z-10 h-full max-h-[230px] sm:max-h-[285px] lg:max-h-[min(88%,500px)] xl:max-h-[min(90%,550px)] w-auto max-w-full object-contain object-bottom select-none pointer-events-none drop-shadow-[0_12px_20px_rgba(0,0,0,0.18)] dark:drop-shadow-[0_16px_28px_rgba(0,0,0,0.75)]"
              />

              {/* Simple bare Mouse + small Scroll text right over the base of the shirt */}
              <button
                type="button"
                onClick={() => scrollToSection("about")}
                aria-label="Scroll to explore"
                className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-1.5 text-white/90 hover:text-white transition-opacity duration-200 cursor-pointer whitespace-nowrap group drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]"
              >
                <span className="w-[14px] h-[21px] rounded-full border border-white/80 flex justify-center pt-1">
                  <span className="w-0.5 h-1.5 rounded-full bg-white animate-mouse-wheel" />
                </span>
                <span className="text-[11px] font-medium tracking-wide opacity-90 group-hover:opacity-100">
                  Scroll to explore
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
