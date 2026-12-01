import { useState, useEffect } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { fetchCodingJourneyStats } from "@/lib/codingStats";

const About = () => {
  const { ref: aboutRef, isVisible: aboutVisible } = useScrollAnimation();

  // Dynamic peak stats initialized with latest verified values to prevent layout shift
  const [stats, setStats] = useState({
    lcTitle: "Knight",
    lcPeak: 2003,
    lcTop: "2.6",
    cfRank: "Specialist",
    cfPeak: 1461,
    ccStars: "3-star",
    totalSolved: "1,500+"
  });

  useEffect(() => {
    fetchCodingJourneyStats()
      .then((data) => {
        if (!data) return;

        // 1. LeetCode peak rating, title and top percentile
        const lcPeak = data.leetcode?.maxRating ?? 2003;
        const lcTitle =
          lcPeak >= 2150 ? "Guardian" :
          lcPeak >= 1850 ? "Knight" : "Top Solver";
        const topPct = data.leetcode?.topPercentage;
        const lcTop =
          topPct != null
            ? (topPct % 1 !== 0 ? topPct.toFixed(1) : topPct.toString())
            : "2.6";

        // 2. Codeforces peak rating and rank title
        const cfPeak = data.codeforces?.maxRating ?? 1461;
        let cfRank = data.codeforces?.maxRankTitle;
        if (!cfRank) {
          if (cfPeak >= 2400) cfRank = "Grandmaster";
          else if (cfPeak >= 2100) cfRank = "Master";
          else if (cfPeak >= 1900) cfRank = "Candidate Master";
          else if (cfPeak >= 1600) cfRank = "Expert";
          else if (cfPeak >= 1400) cfRank = "Specialist";
          else if (cfPeak >= 1200) cfRank = "Pupil";
          else cfRank = "Newbie";
        } else {
          cfRank = cfRank.charAt(0).toUpperCase() + cfRank.slice(1);
        }

        // 3. CodeChef stars
        const ccPeak = data.codechef?.maxRating ?? 1661;
        let ccStars = "";
        if (data.codechef?.maxStars) {
          const count = (data.codechef.maxStars.match(/★/g) || []).length;
          if (count > 0) {
            ccStars = `${count}-star`;
          }
        }
        if (!ccStars) {
          if (ccPeak >= 2500) ccStars = "7-star";
          else if (ccPeak >= 2200) ccStars = "6-star";
          else if (ccPeak >= 2000) ccStars = "5-star";
          else if (ccPeak >= 1800) ccStars = "4-star";
          else if (ccPeak >= 1600) ccStars = "3-star";
          else if (ccPeak >= 1400) ccStars = "2-star";
          else ccStars = "1-star";
        }

        // 4. Total Solved across all platforms
        const total = data.totalSolvedAllPlatforms ?? 1522;
        const roundedSolved = Math.floor(total / 100) * 100;
        const totalSolved = `${roundedSolved.toLocaleString()}+`;

        setStats({
          lcTitle,
          lcPeak,
          lcTop,
          cfRank,
          cfPeak,
          ccStars,
          totalSolved
        });
      })
      .catch((err) => console.error("Failed to load coding stats for About section", err));
  }, []);

  const skills = {
    backend: ["Node.js", "Express.js", "FastAPI", "REST APIs", "WebSockets", "JWT", "Redis", "MongoDB", "MySQL", "ChromaDB"],
    systems: ["C++", "C", "Multithreading", "Concurrency", "POSIX Sockets"],
    frontend: ["React.js", "HTML", "CSS", "TailwindCSS", "DaisyUI"],
    genai: ["RAG", "LangChain", "LangGraph", "Sentence Transformers", "Langfuse", "OpenTelemetry"],
    core: ["Data Structures & Algorithms", "OOPs", "DBMS", "Operating Systems", "Computer Networks", "Low-Level Design"]
  };

  return (
    <section id="about" ref={aboutRef} className="pt-12 pb-16 lg:pt-14 lg:pb-20 bg-transparent">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left Content */}
          <div className={`space-y-8 ${aboutVisible ? 'scroll-animate' : ''}`}>
            <div>
              <p className="text-sm uppercase tracking-wider text-muted-foreground mb-4">
                About Me
              </p>
              <h2 className="text-4xl lg:text-5xl font-bold tracking-tight mb-6">My background</h2>
            </div>

            <div className="space-y-4 text-base md:text-lg text-muted-foreground leading-relaxed">
              <p>
                Final-year CSE at NIT Jalandhar (CGPA 8.56, Top 4%). I enjoy learning how software works beneath the surface—operating systems, concurrency, memory, and networking—which lets me pick up new stacks fast and still go deep.
              </p>

              <p>
                That naturally pulls me toward backend-heavy and distributed systems roles, alongside applied GenAI backed by my SDE internship at Accenture—engineering a LangGraph ReAct agent (FastAPI + OpenTelemetry) that cut retrieval latency by 69% (180ms) and token usage by 34%.
              </p>

              <p className="text-sm md:text-base">
                Recently engineered a concurrent C++ LRU cache sustaining 160,000+ QPS at p99 &lt; 0.24ms, alongside a distributed real-time messaging engine holding 35ms p95 latency under cluster load.
              </p>

              <p className="text-sm md:text-base">
                {stats.lcTitle} on LeetCode ({stats.lcPeak} peak · Top {stats.lcTop}%), Codeforces {stats.cfRank} ({stats.cfPeak}), CodeChef {stats.ccStars} — {stats.totalSolved} solved. Meta Hacker Cup Round 2 · Flipkart GRiD Semi-Finalist (Top 0.5% of 170k+).
              </p>

              <p className="text-sm md:text-base">
                Reference contributor to xerj-org/xerj (19k★), PostHog/posthog.com bug triage (#23106), and GDG CP Lead at NIT Jalandhar — authored 35 contest problems and mentored 70+ juniors.
              </p>

              <p className="text-sm md:text-base">
                <span className="text-foreground font-medium">adityac.codes</span> itself runs a first-party PostHog reverse proxy (via Vercel rewrites) so privacy browsers retain telemetry &amp; Session Replays—using real playback to remove non-passive wheel scroll-jacking, tighten Hero above-the-fold spacing, and self-host SF Pro display fonts.
              </p>
            </div>

            {/* Minimal Underneath Cue */}
            <div className="pt-4">
              <a
                href="#timeline"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('timeline')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors group cursor-pointer"
              >
                <span>Where the numbers came from</span>
                <span className="transition-transform group-hover:translate-y-0.5">↓</span>
              </a>
            </div>

          </div>

          {/* Right Content - Skills Card */}
          <div
            className={`premium-card rounded-3xl p-8 ${aboutVisible ? 'scroll-animate scroll-animate-delay-2' : ''}`}
          >
            <h3 className="text-2xl font-bold mb-8">Skills & Expertise</h3>

            <div className="space-y-6">
              {Object.entries({
                "Backend": skills.backend,
                "Systems": skills.systems,
                "Frontend": skills.frontend,
                "GenAI": skills.genai,
                "Core CS": skills.core,
              }).map(([category, items]) => (
                <div key={category}>
                  <h4 className="text-sm uppercase tracking-wider text-muted-foreground mb-3">
                    {category}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 bg-white dark:bg-gray-800 text-black dark:text-white rounded-full text-sm font-medium border border-border hover:border-black dark:hover:border-white transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
