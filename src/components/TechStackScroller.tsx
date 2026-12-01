import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useRef } from "react";

interface MetricItem {
  metric: string;
  context: string;
  targetId: string;
}

const impactMetrics: MetricItem[] = [
  {
    metric: "160k+ QPS",
    context: "C++ Concurrent LRU Cache",
    targetId: "projects",
  },
  {
    metric: "−69% Retrieval Latency",
    context: "Production LangGraph @ Accenture",
    targetId: "timeline",
  },
  {
    metric: "35ms p95",
    context: "Distributed Messaging Engine",
    targetId: "projects",
  },
  {
    metric: "LeetCode Knight · 2003",
    context: "Top 2.6% Globally",
    targetId: "coding-dashboard",
  },
  {
    metric: "Contributor to xerj-org/xerj (19k★)",
    context: "Official Reference Index",
    targetId: "opensource",
  },
  {
    metric: "1,500+ Problems Solved",
    context: "Algorithms & Data Structures",
    targetId: "coding-dashboard",
  },
  {
    metric: "Codeforces Specialist",
    context: "1461 Peak Rating",
    targetId: "coding-dashboard",
  },
  {
    metric: "Meta Hacker Cup",
    context: "Round 2 Qualifier",
    targetId: "timeline",
  },
  {
    metric: "Flipkart GRiD",
    context: "Top 0.5% · 170k+ Entrants",
    targetId: "timeline",
  },
];

const TechStackScroller = () => {
  const { ref: scrollerRef, isVisible: scrollerVisible } = useScrollAnimation();
  const containerRef = useRef<HTMLDivElement>(null);

  const handleJump = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const MetricList = () => (
    <div className="flex items-center shrink-0">
      {impactMetrics.map((item, index) => (
        <div key={index} className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => handleJump(item.targetId)}
            className="tech-item group flex flex-col items-start justify-center text-left cursor-pointer select-none transition-opacity duration-300 opacity-85 hover:opacity-100 focus:outline-none"
          >
            <span className="text-xs sm:text-[13px] md:text-sm font-semibold tracking-tight text-white/95 whitespace-nowrap group-hover:text-blue-400 transition-colors duration-200 font-mono">
              {item.metric}
            </span>
            <span className="text-[10.5px] sm:text-[11px] md:text-xs text-neutral-400 font-normal whitespace-nowrap mt-0.5 tracking-normal">
              {item.context}
            </span>
          </button>

          {/* Subtle Hairline Divider */}
          <div className="h-6 sm:h-7 w-px bg-white/10 mx-6 sm:mx-8 md:mx-10 shrink-0 select-none" />
        </div>
      ))}
    </div>
  );

  return (
    <section
      ref={scrollerRef}
      className={`shrink-0 py-3.5 sm:py-4 bg-[#0a0b0c] dark:bg-[#070809] border-t border-white/10 dark:border-white/[0.06] overflow-hidden transition-opacity duration-700 ${
        scrollerVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="max-w-full relative" ref={containerRef}>
        {/* Smooth wide edge fade masks */}
        <div
          className="absolute left-0 top-0 bottom-0 w-12 sm:w-24 md:w-32 bg-gradient-to-r from-[#0a0b0c] dark:from-[#070809] via-[#0a0b0c]/85 dark:via-[#070809]/85 to-transparent z-10 pointer-events-none"
          style={{ left: "-1px" }}
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-12 sm:w-24 md:w-32 bg-gradient-to-l from-[#0a0b0c] dark:from-[#070809] via-[#0a0b0c]/85 dark:via-[#070809]/85 to-transparent z-10 pointer-events-none"
          style={{ right: "-1px" }}
        />

        <div className="flex animate-scroll-calm w-max hover:[animation-play-state:paused] active:[animation-play-state:paused]">
          <MetricList />
          <MetricList />
        </div>
      </div>
    </section>
  );
};

export default TechStackScroller;

const styles = `
  @keyframes scroll-calm {
    0% {
      transform: translate3d(0, 0, 0);
    }
    100% {
      transform: translate3d(-50%, 0, 0);
    }
  }

  .animate-scroll-calm {
    animation: scroll-calm 72s linear infinite;
    will-change: transform;
  }

  @media (max-width: 640px) {
    .animate-scroll-calm {
      animation-duration: 50s;
    }
  }
`;

if (typeof document !== "undefined" && !document.getElementById("tech-scroller-styles-v2")) {
  const styleSheet = document.createElement("style");
  styleSheet.id = "tech-scroller-styles-v2";
  styleSheet.innerText = styles;
  document.head.appendChild(styleSheet);
}
