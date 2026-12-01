import { Button } from "@/components/ui/button";
import { ArrowRight, Download, Trophy } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useEffect, useState, useRef } from "react";
import { useFastFloat } from "@/hooks/useFastFloat";

const breadthAreas: Array<{ top: string; bottom?: string }> = [
  { top: "GenAI" },
  { top: "Systems", bottom: "Engineering" },
  { top: "Frontend", bottom: "Development" },
  { top: "Competitive", bottom: "Programming" },
];

const Hero = () => {
  const { ref: heroRef, isVisible: heroVisible } = useScrollAnimation();
  const [isMobile, setIsMobile] = useState(false);
  const blobA = useRef<HTMLDivElement | null>(null);
  const blobB = useRef<HTMLDivElement | null>(null);
  const blobC = useRef<HTMLDivElement | null>(null);
  const { animate } = useFastFloat();

  useEffect(() => {
    const mq = typeof window !== "undefined" && window.matchMedia ? window.matchMedia("(max-width: 767px)") : null;
    const update = () => {
      const inner = typeof window !== "undefined" ? window.innerWidth <= 767 : false;
      setIsMobile((mq && mq.matches) || inner);
    };
    update();
    mq?.addEventListener?.("change", update);
    return () => mq?.removeEventListener?.("change", update);
  }, []);

  useEffect(() => {
    if (isMobile) {
      const stopA = animate(blobA.current);
      const stopB = animate(blobB.current);
      const stopC = animate(blobC.current);
      return () => {
        stopA();
        stopB();
        stopC();
      };
    }
    [blobA, blobB, blobC].forEach((r) => {
      if (r.current) r.current.style.transform = "";
    });
    return;
  }, [isMobile, animate]);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const openCommandPalette = () => {
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  };

  return (
    <section
      ref={heroRef}
      className="flex-1 bg-background relative overflow-hidden pt-20 sm:pt-24 lg:pt-20 pb-0 flex flex-col justify-between"
    >
      {/* Subtle atmospheric background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div
          ref={blobA}
          className={`absolute top-16 left-10 w-48 h-48 rounded-full will-change-transform ${isMobile ? "" : "animate-float-sm md:animate-float"}`}
          style={{ background: "radial-gradient(circle, rgba(191,219,254,0.26) 0%, rgba(191,219,254,0) 70%)" }}
        />
        <div
          ref={blobB}
          className={`absolute top-28 right-16 w-60 h-60 rounded-full will-change-transform ${isMobile ? "" : "animate-float-sm md:animate-float"}`}
          style={{ background: "radial-gradient(circle, rgba(233,213,255,0.18) 0%, rgba(233,213,255,0) 70%)", animationDelay: "1s" }}
        />
        <div
          ref={blobC}
          className={`absolute bottom-12 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full will-change-transform ${isMobile ? "" : "animate-float-sm md:animate-float"}`}
          style={{ background: "radial-gradient(circle, rgba(59,130,246,0.12) 0%, rgba(59,130,246,0) 70%)", animationDelay: "1.5s" }}
        />
      </div>

      <div className="max-w-7xl mx-auto w-full px-5 sm:px-6 flex-1 flex flex-col justify-between relative z-10">
        {/* Unobtrusive Top Command Palette Trigger */}
        <div className="hidden sm:flex justify-end w-full pt-1 pb-2 lg:pb-0">
          <button
            type="button"
            onClick={openCommandPalette}
            className="bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-900 dark:to-card text-gray-900 dark:text-white px-3.5 py-1.5 rounded-full text-xs font-medium shadow-sm border border-black/15 dark:border-white/10 hover:border-foreground/30 transition-colors cursor-pointer"
          >
            Press{" "}
            <kbd className="px-1.5 py-0.5 mx-1 bg-gray-300/60 dark:bg-gray-800/70 border border-black/15 dark:border-white/20 rounded text-[11px] font-mono font-semibold">
              Ctrl+K
            </kbd>{" "}
            to search or ask
          </button>
        </div>

        {/* Main 3-Column Hero Stage: Left Identity | Center Portrait | Right T-Shaped Stack */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-4 items-center flex-1">
          {/* LEFT COLUMN: Identity & Primary Actions */}
          <div className={`order-1 lg:col-span-4 flex flex-col justify-center lg:pb-8 ${heroVisible ? "scroll-animate" : ""}`}>
            <p className="text-xs sm:text-sm font-mono uppercase tracking-[0.2em] text-muted-foreground mb-1.5 sm:mb-2">
              Hi, I am
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.1rem] xl:text-[3.85rem] font-bold tracking-tight leading-[1.02] text-foreground">
              Aditya Chauhan
            </h1>

            <div className="mt-2.5 sm:mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <p className="text-base sm:text-lg xl:text-xl font-medium text-foreground/85">
                A Software Engineer
              </p>
              <span className="text-border hidden sm:inline">&bull;</span>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-600 dark:text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                NIT Jalandhar &apos;27
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 pt-4 sm:pt-5">
              <Button
                size="lg"
                className="rounded-full gap-2 px-5 sm:px-6 py-4 sm:py-5 text-sm sm:text-base font-medium btn-premium-shine shadow-sm cursor-pointer"
                onClick={() => window.open("/Aditya_Chauhan_Resume.pdf", "_blank")}
              >
                <span>Resume</span>
                <Download className="w-4 h-4" />
              </Button>

              <Button
                variant="outline"
                size="sm"
                className="rounded-full gap-1.5 px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium border border-border/80 text-foreground hover:bg-foreground hover:text-background hover:border-foreground transition-all duration-200 btn-premium-shine cursor-pointer"
                onClick={() => scrollToSection("projects")}
              >
                <span>Projects</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>

              <Button
                variant="outline"
                size="sm"
                className="rounded-full gap-1.5 px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium border border-border/80 text-foreground hover:bg-foreground hover:text-background hover:border-foreground transition-all duration-200 btn-premium-shine cursor-pointer"
                onClick={() => scrollToSection("coding-dashboard")}
              >
                <span>CP Skills</span>
                <Trophy className="w-3.5 h-3.5" />
              </Button>
            </div>

            {/* Desktop Scroll Cue */}
            <button
              type="button"
              onClick={() => scrollToSection("about")}
              className="hidden lg:inline-flex items-center gap-2 mt-6 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors w-fit group cursor-pointer"
            >
              <span className="w-4 h-6 rounded-full border border-foreground/35 flex justify-center pt-1">
                <span className="w-0.5 h-1.5 rounded-full bg-foreground/70 animate-mouse-wheel" />
              </span>
              <span>Scroll to explore</span>
            </button>
          </div>

          {/* RIGHT COLUMN (order-2 on mobile, order-3 on desktop): T-Shaped Craft Visualization */}
          <div className={`order-2 lg:order-3 lg:col-span-5 xl:col-span-4 flex flex-col justify-center lg:pb-8 ${heroVisible ? "scroll-animate scroll-animate-delay-1" : ""}`}>
            <div className="w-full max-w-md mx-auto lg:ml-auto lg:mr-0">
              {/* Eyebrow */}
              <div className="flex items-center justify-between mb-2 sm:mb-2.5 px-1">
                <span className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">
                  I Love
                </span>
                <span className="text-[10px] sm:text-[11px] font-mono text-muted-foreground/80">
                  Breadth &times; Depth
                </span>
              </div>

              {/* TOP BAR OF THE "T": Wide Breadth Across Stack & Algorithms */}
              <div className="grid grid-cols-4 gap-1.5 pb-2.5 border-b-2 border-foreground/20 dark:border-white/20">
                {breadthAreas.map((area) => (
                  <div
                    key={area.top}
                    className="group relative flex flex-col items-center justify-center rounded-lg border border-border/70 bg-card/60 dark:bg-white/[0.03] px-1.5 py-2 text-center transition-colors duration-200 hover:border-foreground/30 hover:bg-muted/60"
                  >
                    <span className="text-[11px] sm:text-xs font-semibold text-foreground/90 leading-tight">
                      {area.top}
                    </span>
                    {area.bottom && (
                      <span className="text-[10px] sm:text-[11px] font-medium text-muted-foreground leading-tight mt-0.5">
                        {area.bottom}
                      </span>
                    )}
                    {/* Subtle tick tying node onto horizontal T-rail */}
                    <span
                      className="absolute -bottom-[11px] left-1/2 -translate-x-1/2 w-px h-2 bg-foreground/25 dark:bg-white/25"
                      aria-hidden="true"
                    />
                  </div>
                ))}
              </div>

              {/* VERTICAL STEM CONNECTOR OF THE "T" */}
              <div className="flex flex-col items-center">
                <div
                  className="w-[2px] h-4 sm:h-5 bg-gradient-to-b from-foreground/35 via-blue-500/70 to-blue-500"
                  aria-hidden="true"
                />

                {/* DEEP VERTICAL SPECIALTY ANCHOR */}
                <div className="w-[88%] sm:w-[82%] rounded-2xl border border-blue-500/30 dark:border-blue-400/25 bg-card/90 dark:bg-white/[0.04] px-4 py-3 sm:py-3.5 text-center shadow-sm hover:border-blue-500/60 transition-colors">
                  <div className="inline-flex items-center gap-1.5 mb-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400 font-semibold">
                      Core Depth
                    </span>
                  </div>
                  <p className="text-sm sm:text-base xl:text-lg font-extrabold tracking-tight text-foreground uppercase">
                    Distributed Backend
                  </p>
                  <p className="text-[10px] sm:text-[11px] font-mono text-muted-foreground mt-0.5">
                    Concurrency &bull; Caching &bull; Low Latency
                  </p>
                </div>

                {/* Vertical Tail Continuation */}
                <div
                  className="w-[2px] h-3 sm:h-4 bg-gradient-to-b from-blue-500/60 to-transparent"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>

          {/* CENTER COLUMN (order-3 on mobile, order-2 on desktop): Cutout Portrait Anchored Flush onto Strip */}
          <div className={`order-3 lg:order-2 lg:col-span-3 xl:col-span-4 flex flex-col items-center justify-end self-end w-full ${heroVisible ? "scroll-animate scroll-animate-delay-2" : ""}`}>
            <div className="relative flex items-end justify-center w-full">
              {/* Studio Rim Glow behind silhouette for clean light/dark separation */}
              <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[82%] h-[82%] rounded-full pointer-events-none blur-2xl opacity-75 dark:opacity-90"
                style={{
                  background: "radial-gradient(circle at 50% 45%, rgba(59,130,246,0.22) 0%, rgba(168,85,247,0.12) 45%, transparent 75%)",
                }}
                aria-hidden="true"
              />
              <img
                src="/Aditya-PFP-dark-blue-tranparent-shirt.webp"
                alt="Aditya Chauhan"
                fetchPriority="high"
                loading="eager"
                decoding="async"
                className="relative z-10 w-auto h-[210px] sm:h-[260px] lg:h-[clamp(320px,48vh,470px)] xl:h-[clamp(360px,54vh,520px)] max-w-full object-contain object-bottom select-none pointer-events-none drop-shadow-[0_12px_28px_rgba(0,0,0,0.22)] dark:drop-shadow-[0_12px_32px_rgba(0,0,0,0.65)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
