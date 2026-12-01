import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useRef } from "react";

interface MetricItem {
  metric: string;
  context: string;
}

const impactMetrics: MetricItem[] = [
  {
    metric: "160,000+ QPS",
    context: "Concurrent LRU Cache • C++",
  },
  {
    metric: "-69% Retrieval Latency",
    context: "Production Agent @ Accenture",
  },
  {
    metric: "LeetCode Knight",
    context: "2003 Peak Rating • Top 2.6% Globally",
  },
  {
    metric: "-34% LLM Token Usage",
    context: "ReAct Agent Optimization",
  },
  {
    metric: "1,500+ Problems Solved",
    context: "Data Structures & Algorithms",
  },
  {
    metric: "Codeforces Specialist",
    context: "1461 Peak Rating",
  },
  {
    metric: "19,000+ ★ Contributor",
    context: "Official Reference on XERJ Corpus Hub",
  },
  {
    metric: "Meta Hacker Cup",
    context: "Round 2 Global Qualifier",
  },
  {
    metric: "Flipkart GRiD Semi-Finalist",
    context: "Top 0.5% Nationally • 170k+ Entrants",
  },
];

const TechStackScroller = () => {
  const { ref: scrollerRef, isVisible: scrollerVisible } = useScrollAnimation();
  const containerRef = useRef<HTMLDivElement>(null);

  const MetricList = () => (
    <div className="flex items-center shrink-0">
      {impactMetrics.map((item, index) => (
        <div key={index} className="flex items-center shrink-0">
          <div className="tech-item group flex flex-col items-start justify-center cursor-default select-none transition-all duration-200">
            {/* Line 1: Dominant Metric */}
            <span className="text-sm sm:text-base md:text-lg lg:text-xl font-bold tracking-tight text-white whitespace-nowrap group-hover:text-blue-400 transition-colors duration-200 font-mono">
              {item.metric}
            </span>
            {/* Line 2: Context / Engineering Reality */}
            <span className="text-[11px] sm:text-xs md:text-sm text-neutral-400 font-medium whitespace-nowrap mt-0.5 tracking-normal">
              {item.context}
            </span>
          </div>

          {/* Clean Vertical Hairline Divider */}
          <div className="h-7 sm:h-8 md:h-9 w-px bg-white/15 dark:bg-white/10 mx-5 sm:mx-7 md:mx-9 shrink-0 select-none" />
        </div>
      ))}
    </div>
  );

  return (
    <section
      ref={scrollerRef}
      className={`shrink-0 py-4 sm:py-5 lg:py-5 bg-[#0c0d0e] dark:bg-[#070809] border-y border-white/10 dark:border-white/5 overflow-hidden transition-opacity duration-700 ${
        scrollerVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        className="max-w-full relative"
        ref={containerRef}
      >
        {/* Responsive edge gradient masks */}
        <div
          className="absolute left-0 top-0 bottom-0 w-8 sm:w-16 md:w-24 bg-gradient-to-r from-[#0c0d0e] dark:from-[#070809] via-[#0c0d0e]/80 dark:via-[#070809]/80 to-transparent z-10 pointer-events-none"
          style={{ left: '-1px' }}
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-8 sm:w-16 md:w-24 bg-gradient-to-l from-[#0c0d0e] dark:from-[#070809] via-[#0c0d0e]/80 dark:via-[#070809]/80 to-transparent z-10 pointer-events-none"
          style={{ right: '-1px' }}
        />

        <div className="flex animate-scroll w-max hover:[animation-play-state:paused] active:[animation-play-state:paused]">
          <MetricList />
          <MetricList />
        </div>
      </div>
    </section>
  );
};

export default TechStackScroller;

// Scroller styles
const styles = `
  @keyframes scroll {
    0% {
      transform: translate3d(0, 0, 0);
    }
    100% {
      transform: translate3d(-50%, 0, 0);
    }
  }

  .animate-scroll {
    animation: scroll 36s linear infinite;
    will-change: transform;
  }

  @media (max-width: 640px) {
    .animate-scroll {
      animation-duration: 28s;
    }
  }
`;

if (typeof document !== "undefined" && !document.getElementById("tech-scroller-styles")) {
  const styleSheet = document.createElement("style");
  styleSheet.id = "tech-scroller-styles";
  styleSheet.innerText = styles;
  document.head.appendChild(styleSheet);
}
