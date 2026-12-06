import { Card, CardContent } from "@/components/ui/card";
import {
  Github,
  Star,
  ShieldCheck,
  ExternalLink,
} from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const OpenSource = () => {
  const { ref: sectionRef, isVisible } = useScrollAnimation();

  return (
    <section
      id="opensource"
      ref={sectionRef}
      className="py-16 px-6 bg-transparent"
    >
      <div className="max-w-7xl mx-auto">
        {/* ── Single Section Heading ── */}
        <div className={`text-center mb-8 ${isVisible ? "scroll-animate" : ""}`}>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Open source contributions
            </span>
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base max-w-xl mx-auto mt-2">
            Production root-cause diagnosis, upstream fixes, and verified AI reference memory
          </p>
        </div>

        <div className={`max-w-5xl mx-auto grid md:grid-cols-2 gap-6 ${isVisible ? "scroll-animate scroll-animate-delay-1" : ""}`}>
          {/* ── Contribution #01: PostHog / posthog.com ── */}
          <Card className="w-full flex flex-col rounded-2xl sm:rounded-3xl border border-border/60 bg-card shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
            <CardContent className="p-6 sm:p-8 flex flex-col flex-1 justify-between space-y-5">
              <div className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-border/40">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 uppercase tracking-wider shadow-sm">
                      Contribution #01
                    </span>

                    <span className="text-border dark:text-border/60 hidden sm:inline select-none">
                      |
                    </span>

                    <a
                      href="https://github.com/PostHog/posthog.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 flex items-center gap-1.5 hover:bg-amber-500/20 transition-colors"
                    >
                      <Star className="w-3.5 h-3.5 fill-current" />
                      ★ 1.2k+ Stars
                    </a>

                    <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Fixed in #23171
                    </span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Github className="w-5 h-5 text-foreground shrink-0" />
                    <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                      PostHog / posthog.com
                    </h3>
                    <span className="text-xs text-muted-foreground">
                      &bull; Product Analytics Unicorn (Official Web &amp; Handbook Repo)
                    </span>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Tracked down a production bug on <strong className="text-foreground font-semibold">PostHog&rsquo;s</strong> interactive hiring globe where hover tooltips disappeared and dragging stuttered in Brave Browser. Traced it to Brave&rsquo;s canvas privacy noise slightly shifting pixel RGB values, breaking how the map detects hovered countries. Reported in <span className="font-mono text-foreground font-medium">PR #22200</span> with screen-recorded repros and root-cause analysis; maintainer <span className="font-mono text-foreground font-medium">@brittanyjoiner15</span> verified it in <strong className="text-foreground font-semibold">Issue #23106</strong> (crediting <span className="font-mono text-foreground font-medium">@0xAditya-Labs</span>), leading PostHog&rsquo;s engineering team to ship the fix in <strong className="text-foreground font-semibold font-mono">PR #23171</strong>.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {[
                    "PostHog",
                    "Root-Cause Debugging",
                    "Browser Privacy",
                    "amCharts 5",
                    "TypeScript",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-0.5 rounded-full bg-secondary/80 border border-border/50 text-foreground font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-border/40 flex flex-wrap items-center gap-4">
                <a
                  href="https://github.com/PostHog/posthog.com/issues/23106"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 hover:underline transition-colors"
                >
                  <Github className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>Issue #23106</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://github.com/PostHog/posthog.com/pull/23171"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400 hover:underline transition-colors"
                >
                  <span>Fix PR #23171</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href="https://github.com/PostHog/posthog.com/pull/22200"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground hover:underline transition-colors"
                >
                  <span>Report PR #22200</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </CardContent>
          </Card>

          {/* ── Contribution #02: xerj-org / xerj ── */}
          <Card className="w-full flex flex-col rounded-2xl sm:rounded-3xl border border-border/60 bg-card shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
            <CardContent className="p-6 sm:p-8 flex flex-col flex-1 justify-between space-y-5">
              <div className="space-y-5">
                {/* ── Header: Contribution #02 distinctly separated from Star pill ── */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-border/40">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    {/* Contribution #02 Tag - Distinctly highlighted & separated */}
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 uppercase tracking-wider shadow-sm">
                      Contribution #02
                    </span>

                    {/* Visual separation */}
                    <span className="text-border dark:text-border/60 hidden sm:inline select-none">
                      |
                    </span>

                    {/* Supporting pill */}
                    <a
                      href="https://github.com/xerj-org/xerj"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 flex items-center gap-1.5 hover:bg-amber-500/20 transition-colors"
                    >
                      <Star className="w-3.5 h-3.5 fill-current" />
                      ★ &gt; 19,000 Stars
                    </a>
                  </div>

                  {/* Live Official Contributor Badge */}
                  <div className="shrink-0 flex items-center">
                    <a
                      href="https://hub.xerj.org/contributors/0xAditya-Labs"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:opacity-85 transition-opacity"
                      title="XERJ Corpus Hub Verified Contributor Profile"
                    >
                      <img
                        src="https://hub.xerj.org/contributors/0xAditya-Labs/badge.svg"
                        alt="XERJ Corpus Hub Contributor Badge"
                        className="h-5 sm:h-6 object-contain"
                        loading="lazy"
                      />
                    </a>
                  </div>
                </div>

                {/* ── Core Content: Clear & Scannable in 5 Seconds (No Internal Cards) ── */}
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Github className="w-5 h-5 text-foreground shrink-0" />
                    <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                      xerj-org / xerj
                    </h3>
                    <span className="text-xs text-muted-foreground">
                      &bull; Rust AI Search &amp; MCP Server
                    </span>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Selected as an official reference contributor for the <strong className="text-foreground font-semibold">XERJ Corpus Hub</strong> (&gt;19,000 GitHub stars). My implementation in <code className="text-xs bg-muted/80 px-1.5 py-0.5 rounded text-foreground font-mono">0xAditya-Labs/My_Portfolio</code> (commit <span className="font-mono text-foreground font-medium">4c18ca9098</span>) was curated into the global memory index — enabling autonomous AI coding agents to search, cite, and retrieve production-grade TypeScript &amp; 3D canvas patterns instead of hallucinating code.
                  </p>
                </div>

                {/* ── Tags: Clean inline pills ── */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {[
                    "Rust (Upstream)",
                    "Model Context Protocol (MCP)",
                    "TypeScript",
                    "AI Search Engine",
                    "Agent Reference Memory",
                    "MIT License",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-0.5 rounded-full bg-secondary/80 border border-border/50 text-foreground font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* ── Single Action Link ── */}
              <div className="pt-4 border-t border-border/40">
                <a
                  href="https://github.com/xerj-org/xerj"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 hover:underline transition-colors"
                >
                  <Github className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>View xerj-org/xerj on GitHub (★ 19k+)</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default OpenSource;
