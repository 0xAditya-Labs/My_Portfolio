import { Github, Linkedin, Mail, Twitter, ArrowUp } from "lucide-react";
import { useState, useEffect } from "react";
import HaloSpray from "./HaloSpray";
import { fetchCodingJourneyStats } from "@/lib/codingStats";

const Footer = () => {
  const [lcRating, setLcRating] = useState<number | null>(null);
  const [lcTitle, setLcTitle] = useState<string>("Knight");
  const [shouldAnimateHalo, setShouldAnimateHalo] = useState(false);

  useEffect(() => {
    // Only load and run WebGL canvas when the user scrolls down, preserving initial page load performance
    const checkScroll = () => {
      if (window.scrollY > 300) {
        setShouldAnimateHalo(true);
        window.removeEventListener("scroll", checkScroll);
      }
    };
    window.addEventListener("scroll", checkScroll, { passive: true });
    checkScroll();
    return () => window.removeEventListener("scroll", checkScroll);
  }, []);

  useEffect(() => {
    fetchCodingJourneyStats()
      .then((data) => {
        const rating = data?.leetcode?.currentRating || data?.leetcode?.maxRating;
        if (rating) {
          setLcRating(rating);
          if (rating >= 2150) setLcTitle("Guardian");
          else if (rating >= 1850) setLcTitle("Knight");
          else setLcTitle("User");
        }
      })
      .catch((err) => console.error("Failed to fetch LC stats for footer", err));
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenCommandPalette = () => {
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  };

  return (
    <footer className="bg-[#0a0a0a] pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-12 lg:pb-6 relative overflow-hidden text-neutral-300">
      {/* Black atmospheric lighting system */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden>
        <div
          className="absolute -bottom-28 -left-24 w-96 h-96 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, rgba(59, 130, 246, 0) 70%)' }}
        />
        <div
          className="absolute -bottom-28 -right-24 w-96 h-96 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(168, 85, 247, 0.15) 0%, rgba(168, 85, 247, 0) 70%)' }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-8 sm:px-16 lg:px-20 relative z-10">
        {/* Main Upper Section: Left Brand + Middle Navigation + Right Animation */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-10 lg:gap-8 mb-6 lg:mb-8">
          {/* Left Column: Identity & Positioning */}
          <div className="space-y-5 max-w-sm lg:w-[38%]">
            {/* Primary Identity Lockup: adityac.codes */}
            <div className="flex items-center gap-2.5">
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white font-sans">
                adityac<span className="text-neutral-500 font-normal">.codes</span>
              </h3>
            </div>

            <p className="text-sm sm:text-base text-neutral-400 leading-relaxed font-normal">
              Building intelligent systems where AI meets full stack development. Final year CSE student at NIT Jalandhar.
            </p>

            {/* Social Links with Refined Software-Product Affordance */}
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="mailto:aditya.chauhan.nitj.ac@gmail.com"
                className="w-9 h-9 rounded-full bg-white/[0.04] hover:bg-white/[0.09] active:bg-white/[0.12] border border-white hover:border-white text-white flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
                aria-label="Send email to Aditya"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com/in/aditya-chauhan-nitj"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/[0.04] hover:bg-white/[0.09] active:bg-white/[0.12] border border-white hover:border-white text-white flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
                aria-label="Aditya's LinkedIn profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://github.com/0xAditya-Labs"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/[0.04] hover:bg-white/[0.09] active:bg-white/[0.12] border border-white hover:border-white text-white flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
                aria-label="Aditya's GitHub profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://x.com/AdityaNitj1204"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/[0.04] hover:bg-white/[0.09] active:bg-white/[0.12] border border-white hover:border-white text-white flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
                aria-label="Aditya's X (Twitter) profile"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://discord.com/users/adityachauhan0703"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/[0.04] hover:bg-white/[0.09] active:bg-white/[0.12] border border-white hover:border-white text-white flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
                aria-label="Aditya's Discord profile (adityachauhan0703)"
                title="Discord: adityachauhan0703"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18.89 4.16a18.7 18.7 0 0 0-4.66-1.44.07.07 0 0 0-.08.03c-.2.37-.43.86-.59 1.23a17.27 17.27 0 0 0-5.12 0 12.3 12.3 0 0 0-.6-1.23.08.08 0 0 0-.08-.03 18.66 18.66 0 0 0-4.65 1.44.07.07 0 0 0-.03.03C.68 8.8.03 13.3.44 17.75a.08.08 0 0 0 .03.06 18.82 18.82 0 0 0 5.72 2.89.08.08 0 0 0 .08-.03 13.4 13.4 0 0 0 1.17-1.9.08.08 0 0 0-.04-.1 12.5 12.5 0 0 1-1.78-.85.08.08 0 0 1-.01-.13c.12-.09.24-.18.35-.28a.07.07 0 0 1 .08-.01 13.52 13.52 0 0 0 11.52 0 .07.07 0 0 1 .08.01c.11.1.23.19.35.28a.08.08 0 0 1-.01.13 11.8 11.8 0 0 1-1.78.85.08.08 0 0 0-.04.1c.34.66.73 1.3 1.17 1.9a.08.08 0 0 0 .08.03 18.78 18.78 0 0 0 5.73-2.89.08.08 0 0 0 .03-.05c.48-5.15-.81-9.61-3.39-13.6a.07.07 0 0 0-.03-.03z" />
                  <circle cx="8.5" cy="12" r="1.3" />
                  <circle cx="15.5" cy="12" r="1.3" />
                </svg>
              </a>
            </div>
          </div>

          {/* Middle Column: Vertical Navigation */}
          <div className="lg:w-[26%] flex flex-col lg:items-center">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
                Navigation
              </h4>
              <nav className="flex flex-col gap-2 sm:gap-2.5">
                <a
                  href="/"
                  className="text-[13px] sm:text-sm text-neutral-400 hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:text-white leading-none flex items-center"
                >
                  Home
                </a>
                <a
                  href="#about"
                  className="text-[13px] sm:text-sm text-neutral-400 hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:text-white leading-none flex items-center"
                >
                  About
                </a>
                <a
                  href="#timeline"
                  className="text-[13px] sm:text-sm text-neutral-400 hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:text-white leading-none flex items-center"
                >
                  Experience
                </a>
                <a
                  href="#projects"
                  className="text-[13px] sm:text-sm text-neutral-400 hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:text-white leading-none flex items-center"
                >
                  Projects
                </a>
                <a
                  href="#coding-dashboard"
                  className="text-[13px] sm:text-sm text-neutral-400 hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:text-white leading-none flex items-center"
                >
                  Coding
                </a>
                <a
                  href="#faq"
                  className="text-[13px] sm:text-sm text-neutral-400 hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:text-white leading-none flex items-center"
                >
                  FAQs
                </a>
                <a
                  href="#analog-side"
                  className="text-[13px] sm:text-sm text-neutral-400 hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:text-white leading-none flex items-center"
                >
                  The Analog Side
                </a>
                <a
                  href="#contact"
                  className="text-[13px] sm:text-sm text-neutral-400 hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:text-white leading-none flex items-center"
                >
                  Contact
                </a>
                <a
                  href="#feedback"
                  className="text-[13px] sm:text-sm text-neutral-400 hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:text-white leading-none flex items-center"
                >
                  Feedback
                </a>
              </nav>
            </div>
          </div>

          {/* Right Column: HaloSpray Animation */}
          <div className="lg:w-[36%] w-full flex items-center justify-center lg:justify-end">
            <div
              className="relative w-full max-w-[280px] sm:max-w-[320px] lg:max-w-[350px] h-[160px] sm:h-[185px] lg:h-[205px] select-none cursor-crosshair"
              aria-hidden="true"
            >
              {/* Radial fade mask that dissolves edges without a square boundary */}
              <div
                style={{
                  position: "absolute",
                  inset: "-24px",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 85% 85% at center, black 45%, transparent 98%)",
                  maskImage:
                    "radial-gradient(ellipse 85% 85% at center, black 45%, transparent 98%)",
                }}
              >
                {shouldAnimateHalo ? (
                  <HaloSpray
                    background="transparent"
                    reach={18}
                    strength={12}
                    dotSize={118}
                    scale={100}
                    showLogo={true}
                    style={{ width: "100%", height: "100%" }}
                  />
                ) : (
                  <div className="w-full h-full" />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Centered Back to Top - Positioned just above the line */}
        <div className="flex justify-center mb-4 lg:mb-6">
          <button
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition-colors duration-200 focus-visible:outline-none underline underline-offset-4"
            aria-label="Back to top"
          >
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform duration-200" />
            <span className="font-medium">Back to top</span>
          </button>
        </div>

        {/* Lower Structure: Divided by Subtle Border */}
        <div className="pt-5 border-t border-white/[0.08]">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center">
              <p className="text-sm text-neutral-400">
                © 2026 Aditya Chauhan. All rights reserved.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs text-neutral-400">
              <span className="flex items-center gap-1.5 sm:gap-2">
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-400/90 shadow-[0_0_6px_rgba(52,211,153,0.4)] animate-pulse" />
                LeetCode: <span className="text-neutral-200 font-mono">{lcTitle}</span>
              </span>
              <span className="flex items-center gap-1.5 sm:gap-2">
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-400/90 shadow-[0_0_6px_rgba(52,211,153,0.4)] animate-pulse" />
                Rating: <span className="text-neutral-200 font-mono">{lcRating !== null ? lcRating : 1959}</span>
              </span>
              <span className="flex items-center gap-1.5 sm:gap-2">
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-400/90 shadow-[0_0_6px_rgba(52,211,153,0.4)] animate-pulse" />
                CGPA: <span className="text-neutral-200 font-mono">8.56</span>
              </span>
            </div>

            <div className="flex flex-col items-center md:items-end text-sm text-neutral-400">
              <p>
                Made with <span className="inline-block text-rose-500/90 text-xs mx-0.5">❤️</span> in BLR
              </p>
              <span className="block text-[11px] text-white/40 mt-1 md:ml-6 tracking-wider">|| ਜੈ ਪਰਮਾਤਮਾ ||</span>
            </div>
          </div>

          {/* Center / Lower: Command Palette Affordance (Exact Copy, Tactile Keycap) */}
          <div className="mt-5 pt-2 flex justify-center">
            <button
              onClick={handleOpenCommandPalette}
              className="group inline-flex items-center gap-2 text-[11px] sm:text-xs text-neutral-400 hover:text-neutral-200 bg-white/[0.02] hover:bg-white/[0.05] active:bg-white/[0.08] px-3.5 sm:px-4 py-1.5 rounded-full border border-white/[0.08] hover:border-white/20 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
              aria-label="Press Ctrl+K to open the command palette"
            >
              <span>Press</span>
              <kbd className="inline-flex items-center justify-center px-1.5 sm:px-2 py-0.5 text-[10px] sm:text-[11px] font-mono font-semibold text-neutral-200 bg-neutral-900 border border-neutral-700/80 rounded shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_1px_2px_rgba(0,0,0,0.5)] group-hover:border-neutral-600 transition-colors">
                Ctrl+K
              </kbd>
              <span>to open the command palette</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
