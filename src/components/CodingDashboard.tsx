import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { fetchCodingJourneyStats } from "@/lib/codingStats";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Code2,
  Calendar,
  TrendingUp,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Flame,
  Monitor,
  Github,
  Target,
  Trophy,
  X,
} from "lucide-react";
import CalendarHeatmap from "react-calendar-heatmap";
import "react-calendar-heatmap/dist/styles.css";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  ReferenceLine,
} from "recharts";

// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// Constants
// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const LC_USER = "Aditya_chauhan__";
const CF_USER = "Adree";
const CC_USER = "chauhanaditya5";
const GFG_USER = "adityacha9ddw";
const GITHUB_USER = "0xAditya-Labs";

// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// Types
// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
interface RatingPoint {
  timestamp: number;
  rating: number;
  contestName?: string;
  rank?: number;
}

interface LeetCodeData {
  currentRating: number | null;
  maxRating: number | null;
  topPercentage: number | null;
  contestsCount: number | null;
  easySolved: number | null;
  mediumSolved: number | null;
  hardSolved: number | null;
  totalSolved: number | null;
  history: RatingPoint[];
}

interface CodeforcesData {
  currentRating: number | null;
  maxRating: number | null;
  currentRankTitle: string | null;
  maxRankTitle: string | null;
  contestsCount: number | null;
  totalSolved: number | null;
  history: RatingPoint[];
}

interface CodeChefData {
  currentRating: number | null;
  maxRating: number | null;
  stars: string | null;
  maxStars: string | null;
  contestsCount: number | null;
  totalSolved: number | null;
  history: RatingPoint[];
}

interface GfgData {
  totalSolved: number | null;
}

interface HeatmapDay {
  date: string;
  count: number;
}

interface CodingJourneyStats {
  leetcode: LeetCodeData;
  codeforces: CodeforcesData;
  codechef: CodeChefData;
  gfg: GfgData;
  heatmap: HeatmapDay[];
  totalActiveDays: number | null;
  totalSolvedAllPlatforms: number | null;
  lastUpdated: string | null;
}

// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// Hooks
// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

/** Animates 0 → target over ~400ms (ease-out) once `enabled` flips true. */
function useCountUp(target: number | null, enabled: boolean): number {
  const [display, setDisplay] = useState(0);
  const hasRun = useRef(false);

  useEffect(() => {
    if (!enabled || hasRun.current || target == null || target <= 0) return;
    hasRun.current = true;

    const duration = 420;
    const fps = 60;
    const steps = Math.round((duration / 1000) * fps);
    let frame = 0;

    const id = setInterval(() => {
      frame++;
      // ease-out cubic: t starts at 1 and curves down
      const t = frame / steps;
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(eased * (target ?? 0)));
      if (frame >= steps) {
        clearInterval(id);
        setDisplay(target ?? 0);
      }
    }, 1000 / fps);

    return () => clearInterval(id);
  }, [enabled, target]);

  return target == null ? 0 : display;
}

/** Returns true once the element enters the viewport (fires once). */
function useInView(ref: React.RefObject<HTMLElement | null>): boolean {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref]);
  return inView;
}

// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// Helpers
// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function fmtRelative(iso: string | null): string {
  if (!iso) return "unknown";
  const diff = Date.now() - new Date(iso).getTime();
  const hrs = Math.floor(diff / 3_600_000);
  if (hrs < 1) return "just now";
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days === 1) return "yesterday";
  if (days < 7) return `${days} days ago`;
  return new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

function historyToChartData(history: RatingPoint[]) {
  let prevRating = 0;
  return history.map((p, i) => {
    const change = i === 0 ? 0 : p.rating - prevRating;
    prevRating = p.rating;
    return {
      date: new Date(p.timestamp).toLocaleDateString("en-US", { month: "short", year: "2-digit" }),
      fullDate: new Date(p.timestamp).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      rating: p.rating,
      ratingChange: change,
      contestName: p.contestName || `Contest #${i + 1}`,
      rank: p.rank,
    };
  });
}

function getCfRankExplanation(rank: string | null) {
  const r = rank?.toLowerCase() || "";
  let desc = "";
  if (r.includes("newbie")) {
    desc = "Newbie is the entry-level rank, indicating initial participation and basic problem-solving skills.";
  } else if (r.includes("pupil")) {
    desc = "Pupil indicates solid foundational coding and growing familiarity with classic algorithms.";
  } else if (r.includes("specialist")) {
    desc = "Specialist represents the top ~15% of active users, showing consistent contest performance and strong data structures knowledge.";
  } else if (r.includes("expert")) {
    desc = "Expert is a highly respected milestone, showcasing deep algorithmic mastery and fast implementation speed.";
  } else if (r.includes("candidate master")) {
    desc = "Candidate Master marks the entrance into elite competitive programming tiers.";
  } else if (r.includes("master") && !r.includes("candidate")) {
    desc = "Master/International Master represents world-class algorithmic proficiency.";
  } else if (r.includes("grandmaster")) {
    desc = "Grandmaster/Legendary Grandmaster is the absolute pinnacle of competitive programming.";
  } else {
    desc = "Reflects algorithmic accuracy and speed under tight contest time limits.";
  }

  return (
    <div className="space-y-2 mt-1">
      <p>{desc}</p>
      <div className="pt-2 border-t border-border/30">
        <span className="block font-medium text-foreground mb-1 text-[10px] uppercase tracking-wider">Codeforces Rating Hierarchy:</span>
        <div className="grid grid-cols-2 gap-x-4 gap-y-0.5 text-[10px] text-muted-foreground/75">
          <div>â€¢ Newbie: &lt; 1200</div>
          <div>â€¢ Pupil: 1200â€“1399</div>
          <div>â€¢ Specialist: 1400â€“1599</div>
          <div>â€¢ Expert: 1600â€“1899</div>
          <div>â€¢ Candidate Master: 1900â€“2099</div>
          <div>â€¢ Master / IM: 2100â€“2399</div>
          <div>â€¢ Grandmaster+: 2400+</div>
        </div>
      </div>
    </div>
  );
}

// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// Sub-components
// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

/** Small external link icon pinned to top-right of a card */
const ProfileLink = ({ url, label }: { url: string; label: string }) => (
  <a
    href={url}
    target="_blank"
    rel="noopener noreferrer"
    title={`Open ${label} profile`}
    className="absolute top-4 right-4 text-muted-foreground/50 hover:text-foreground transition-colors"
    aria-label={`${label} profile`}
  >
    <ExternalLink className="w-3.5 h-3.5" />
  </a>
);

// Remove Global Rank from tooltip to focus on contest, date, rating and change.
interface ChartTooltipPayload {
  payload: {
    contestName?: string;
    fullDate?: string;
    rating?: number;
    ratingChange: number;
  };
}

interface ChartTooltipProps {
  active?: boolean;
  payload?: ChartTooltipPayload[];
}

const ChartTooltip = ({ active, payload }: ChartTooltipProps) => {
  if (!active || !payload?.length) return null;
  const data = payload[0].payload;
  const isPositive = data.ratingChange >= 0;
  return (
    <div className="p-3 bg-card border border-border shadow-xl rounded-lg z-50 text-foreground min-w-[160px]">
      <p className="text-xs font-medium text-muted-foreground max-w-[220px] mb-1 leading-tight line-clamp-2">
        {data.contestName}
      </p>
      <p className="text-xs text-muted-foreground/70 mb-3">{data.fullDate}</p>
      <div className="flex items-center justify-between gap-6">
        <div>
          <p className="text-[10px] uppercase text-muted-foreground font-semibold">Rating</p>
          <p className="text-lg font-bold tabular-nums">{data.rating}</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] uppercase text-muted-foreground font-semibold">Change</p>
          <p className={`text-sm font-bold tabular-nums ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
            {isPositive ? '+' : ''}{data.ratingChange}
          </p>
        </div>
      </div>
    </div>
  );
};

// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// Main component
// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const CodingDashboard = () => {
  const [stats, setStats] = useState<CodingJourneyStats | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [cfExpanded, setCfExpanded] = useState(false);
  const [activeCert, setActiveCert] = useState<string | null>(null);

  useEffect(() => {
    if (!activeCert) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveCert(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeCert]);
  const [lcExpanded, setLcExpanded] = useState(false);

  // Heatmap tooltip state (preserved from original implementation)
  const heatmapRef = useRef<HTMLDivElement | null>(null);
  const tooltipRef = useRef<HTMLDivElement | null>(null);
  const [tooltip, setTooltip] = useState<{
    visible: boolean; x: number; y: number; left: number; top: number; text: string;
  }>({ visible: false, x: 0, y: 0, left: 0, top: 0, text: "" });

  // IntersectionObserver refs for count-up and chart draw triggers
  const statsRowRef = useRef<HTMLDivElement | null>(null);
  const statsInView = useInView(statsRowRef);
  const chartsRowRef = useRef<HTMLDivElement | null>(null);
  const chartsInView = useInView(chartsRowRef);
  const prefersReducedMotion = useMemo(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    []
  );

  // 2-Stage 1-second animation: First draw the line from origin (0-0.7s), then illuminate the gradient area beneath it (0.55-1.0s)
  const [lineDrawPercent, setLineDrawPercent] = useState(0);
  const [areaOpacity, setAreaOpacity] = useState(0);

  useEffect(() => {
    if (!chartsInView) return;
    if (prefersReducedMotion) {
      setLineDrawPercent(100);
      setAreaOpacity(1);
      return;
    }

    let start: number | null = null;
    const lineDuration = 720; // 0.72s to draw the line across the graph
    const totalDuration = 1000; // 1.0s total: line draws first, then area gradient fills beneath
    let rafId: number;

    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const elapsed = timestamp - start;

      // Stage 1: Line progressive draw (0 to 100% in 720ms)
      const lineP = Math.min(elapsed / lineDuration, 1);
      const lineEased = 1 - Math.pow(1 - lineP, 3); // cubic ease-out
      setLineDrawPercent(lineEased * 100);

      // Stage 2: Area fill fade-in (begins around 520ms as line nears completion, finishes at 1000ms)
      if (elapsed > 520) {
        const areaP = Math.min((elapsed - 520) / (totalDuration - 520), 1);
        const areaEased = areaP < 0.5 ? 2 * areaP * areaP : 1 - Math.pow(-2 * areaP + 2, 2) / 2;
        setAreaOpacity(areaEased);
      } else {
        setAreaOpacity(0);
      }

      if (elapsed < totalDuration) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [chartsInView, prefersReducedMotion]);

  // Count-up values for the 4 headline cards
  const lcMaxRating = useCountUp(stats?.leetcode?.maxRating ?? null, statsInView);
  const cfMaxRating = useCountUp(stats?.codeforces?.maxRating ?? null, statsInView);
  const totalSolved = useCountUp(stats?.totalSolvedAllPlatforms ?? null, statsInView);
  const totalContestsCount = stats ? ((stats?.leetcode?.contestsCount || 0) + (stats?.codeforces?.contestsCount || 0) + (stats?.codechef?.contestsCount || 0)) : null;
  const totalContests = useCountUp(totalContestsCount, statsInView);

  // LeetCode Badge Logic
  const rawLcMaxRating = stats?.leetcode?.maxRating;
  let lcBadge = null;
  if (rawLcMaxRating != null) {
    if (rawLcMaxRating >= 2150) {
      lcBadge = { src: "/badge-guardian.webp", name: "Guardian" };
    } else if (rawLcMaxRating >= 1850) {
      lcBadge = { src: "/badge-knight.webp", name: "Knight" };
    }
  }

  // â”€â”€ Fetch stats JSON once â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  useEffect(() => {
    fetchCodingJourneyStats()
      .then((data: CodingJourneyStats) => {
        setStats(data);
        requestAnimationFrame(() => setLoaded(true));
      })
      .catch(() => setLoaded(true));
  }, []);

  // â”€â”€ Heatmap tooltip (ported, preserved logic) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  useEffect(() => {
    const container = heatmapRef.current;
    if (!container) return;

    const adjust = (opts?: { retries?: number; anchorX?: number; anchorY?: number }) => {
      if (!tooltipRef.current || !container) return;
      const tt = tooltipRef.current;
      const bounds = container.getBoundingClientRect();
      const ttW = tt.offsetWidth;
      const ttH = tt.offsetHeight;
      const retries = opts?.retries ?? 0;
      if ((ttW === 0 || ttH === 0) && retries < 3) {
        requestAnimationFrame(() =>
          requestAnimationFrame(() => adjust({ retries: retries + 1, anchorX: opts?.anchorX, anchorY: opts?.anchorY }))
        );
        setTimeout(() => adjust({ retries: retries + 1, anchorX: opts?.anchorX, anchorY: opts?.anchorY }), 16 + retries * 10);
        return;
      }
      setTooltip((prev) => {
        if (!prev.visible) return prev;
        let left = (opts?.anchorX ?? prev.x) + 12;
        let top = (opts?.anchorY ?? prev.y) + 12;
        if (left + ttW > bounds.width) left = Math.max((opts?.anchorX ?? prev.x) - ttW - 12, 8);
        if (top + ttH > bounds.height) top = Math.max(bounds.height - ttH - 8, 8);
        return { ...prev, left, top };
      });
    };

    const resolveCellFromEvent = (e: PointerEvent) => {
      try {
        const cp = (typeof (e as unknown as { composedPath?: () => EventTarget[] }).composedPath === "function")
          ? (e as unknown as { composedPath: () => EventTarget[] }).composedPath()
          : [];
        for (const el of cp || []) {
          if (!el || !(el as Element).getAttribute) continue;
          if ((el as Element).hasAttribute && (el as Element).hasAttribute("data-date")) return el as Element;
        }
        const target = e.target as Element | null;
        if (target) {
          const c = target.closest?.("[data-date]");
          if (c) return c as Element;
        }
        const fromPoint = document.elementFromPoint(e.clientX, e.clientY) as Element | null;
        if (fromPoint) {
          const c2 = (fromPoint as Element).closest?.("[data-date]");
          if (c2) return c2 as Element;
        }
      } catch { /* ignore */ }
      return null;
    };

    const onPointerMove = (e: PointerEvent) => {
      const el = resolveCellFromEvent(e);
      if (el) {
        const date = el.getAttribute("data-date") || "";
        const count = el.getAttribute("data-count") || "0";
        const title = el.getAttribute("data-title") || `${count} submissions on ${date}`;
        const bounds = container!.getBoundingClientRect();
        const anchorX = e.clientX - bounds.left;
        const anchorY = e.clientY - bounds.top;
        setTooltip({ visible: true, x: anchorX, y: anchorY, left: anchorX + 12, top: anchorY + 12, text: title });
        requestAnimationFrame(() => requestAnimationFrame(() => adjust({ retries: 0, anchorX, anchorY })));
      } else {
        setTooltip((t) => (t.visible ? { ...t, visible: false } : t));
      }
    };

    const onPointerOver = (e: PointerEvent) => onPointerMove(e);
    const onPointerOut = () => setTooltip((t) => (t.visible ? { ...t, visible: false } : t));
    const onResize = () => adjust();

    container.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerover", onPointerOver, { passive: true });
    container.addEventListener("pointerout", onPointerOut, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    // Per-rect listeners (robust fallback)
    const attachedRects: Array<{ el: Element; move: EventListener; enter: EventListener; leave: EventListener }> = [];

    const attachPerRectListeners = (attempt = 0) => {
      const nodes = container!.querySelectorAll("[data-date]");
      if (!nodes || nodes.length === 0) {
        if (attempt < 5) setTimeout(() => attachPerRectListeners(attempt + 1), 100 + attempt * 50);
        return;
      }
      nodes.forEach((n) => {
        const move = (ev: Event) => onPointerMove(ev as unknown as PointerEvent);
        const enter = (ev: Event) => onPointerOver(ev as unknown as PointerEvent);
        const leave = () => onPointerOut();
        n.addEventListener("pointermove", move, { passive: true });
        n.addEventListener("pointerenter", enter, { passive: true });
        n.addEventListener("pointerleave", leave, { passive: true });
        attachedRects.push({ el: n, move, enter, leave });
      });
    };

    attachPerRectListeners();

    let mo: MutationObserver | null = null;
    if (container && typeof MutationObserver !== "undefined") {
      mo = new MutationObserver(() => attachPerRectListeners());
      mo.observe(container, { childList: true, subtree: true });
    }

    return () => {
      try { container?.removeEventListener("pointermove", onPointerMove); } catch { /* */ }
      try { container?.removeEventListener("pointerover", onPointerOver); } catch { /* */ }
      try { container?.removeEventListener("pointerout", onPointerOut); } catch { /* */ }
      try { window.removeEventListener("resize", onResize); } catch { /* */ }
      attachedRects.forEach(({ el, move, enter, leave }) => {
        try { el.removeEventListener("pointermove", move); } catch { /* */ }
        try { el.removeEventListener("pointerenter", enter); } catch { /* */ }
        try { el.removeEventListener("pointerleave", leave); } catch { /* */ }
      });
      try { mo?.disconnect(); } catch { /* */ }
    };
  }, [stats]); // re-attach when stats arrive and heatmap renders

  // â”€â”€ Derived chart data â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  const lcChartData = stats?.leetcode?.history?.length
    ? historyToChartData(stats.leetcode.history)
    : [];
  const cfChartData = stats?.codeforces?.history?.length
    ? historyToChartData(stats.codeforces.history)
    : [];

  // â”€â”€ Highest Rank Lines â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  const lcRankLine = (() => {
    const m = stats?.leetcode?.maxRating;
    if (!m) return null;
    if (m >= 2150) return { y: 2150, label: "Guardian" };
    if (m >= 1850) return { y: 1850, label: "Knight" };
    return null;
  })();

  const cfRankLine = (() => {
    const m = stats?.codeforces?.maxRating;
    if (!m) return null;
    if (m >= 2400) return { y: 2400, label: "Grandmaster" };
    if (m >= 2100) return { y: 2100, label: "Master" };
    if (m >= 1900) return { y: 1900, label: "Candidate Master" };
    if (m >= 1600) return { y: 1600, label: "Expert" };
    if (m >= 1400) return { y: 1400, label: "Specialist" };
    if (m >= 1200) return { y: 1200, label: "Pupil" };
    return null;
  })();

  interface HoveredPoint {
    contestName?: string;
    rating?: number;
    ratingChange?: number;
    fullDate?: string;
    date?: string;
  }

  interface ChartMouseEvent {
    isTooltipActive?: boolean;
    activePayload?: Array<{ payload: HoveredPoint }>;
  }

  const [lcHovered, setLcHovered] = useState<HoveredPoint | null>(null);
  const [cfHovered, setCfHovered] = useState<HoveredPoint | null>(null);

  const activeDaysCount = stats?.totalActiveDays || 0;

  const lc = stats?.leetcode;
  const donutData = (
    lc?.easySolved != null || lc?.mediumSolved != null || lc?.hardSolved != null
  )
    ? [
      { name: "Easy", value: lc?.easySolved ?? 0, color: "#22c55e" },
      { name: "Medium", value: lc?.mediumSolved ?? 0, color: "#f59e0b" },
      { name: "Hard", value: lc?.hardSolved ?? 0, color: "#ef4444" },
    ]
    : [];

  const heatmapValues: HeatmapDay[] = stats?.heatmap ?? [];

  // â”€â”€ Responsive chart tick count â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  const [chartMaxTicks, setChartMaxTicks] = useState(8);
  useEffect(() => {
    const update = () => {
      const w = typeof window !== "undefined" ? window.innerWidth : 1024;
      setChartMaxTicks(w < 640 ? 4 : w < 1024 ? 6 : 8);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const xAxisInterval = useCallback(
    (len: number) => (len > 0 ? Math.max(0, Math.floor((len - 1) / chartMaxTicks)) : 0),
    [chartMaxTicks]
  );

  // â”€â”€ Render â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  return (
    <section
      className="py-12 lg:py-14 px-6 bg-transparent"
      id="coding-dashboard"
      style={{ opacity: loaded ? 1 : 0, transition: "opacity 0.4s ease" }}
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <div className="text-center mb-8">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-3 text-foreground">
            Algorithmic Performance
          </h2>
          <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto mb-5 leading-relaxed">
            Verified contest ratings, real-time performance curves, and problem-solving metrics.
          </p>
          {/* Platform profile links */}
          <div className="flex flex-wrap justify-center gap-2 mt-2">
            {[
              { name: "LeetCode", url: `https://leetcode.com/${LC_USER}`, user: LC_USER, icon: "/icons/LeetCode_logo_black.webp", hoverBorder: "hover:border-[#5e6ad2]/50" },
              { name: "Codeforces", url: `https://codeforces.com/profile/${CF_USER}`, user: CF_USER, icon: "/icons/codeforces.webp", hoverBorder: "hover:border-[#e87a36]/50" },
              { name: "CodeChef", url: `https://www.codechef.com/users/${CC_USER}`, user: CC_USER, icon: "/icons/codechef.webp", hoverBorder: "hover:border-amber-600/50" },
              { name: "GeeksforGeeks", url: `https://www.geeksforgeeks.org/user/${GFG_USER}`, user: GFG_USER, icon: "/icons/GeeksForGeeks_logo.webp", hoverBorder: "hover:border-green-600/50" },
              { name: "GitHub", url: `https://github.com/${GITHUB_USER}`, user: GITHUB_USER, icon: Github, hoverBorder: "hover:border-black/50 dark:hover:border-white/50" },
            ].map(({ name, url, user, icon, hoverBorder }) => {
              const IconComponent = typeof icon !== "string" ? icon : null;
              return (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-lg border border-border/60 bg-card hover:border-foreground/30 hover:shadow-sm transition-all duration-200 text-xs sm:text-sm font-medium text-foreground hover:-translate-y-0.5 ${hoverBorder}`}
                >
                  <div className="p-1 rounded bg-foreground/5 dark:bg-foreground/10 flex-shrink-0 border border-border/40 flex items-center justify-center">
                    {IconComponent ? (
                      <IconComponent className="w-3.5 h-3.5 text-black dark:text-white fill-current opacity-80" />
                    ) : (
                      <img src={icon as string} alt={name} className={`w-3.5 h-3.5 object-contain opacity-80 ${name === 'LeetCode' ? 'dark:invert' : ''}`} />
                    )}
                  </div>
                  <div className="flex flex-col items-start leading-none">
                    <span className="mb-0.5 font-semibold text-xs sm:text-sm">{name}</span>
                    <span className="text-[10px] text-muted-foreground font-normal">@{user}</span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        {/* Headline Stat Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8" ref={statsRowRef}>

          {/* LeetCode max rating */}
          <Card className="cj-stat-card relative group transition-all duration-300">
            <ProfileLink url={`https://leetcode.com/${LC_USER}`} label="LeetCode" />
            {lcBadge && (
              <img
                src={lcBadge.src}
                alt={lcBadge.name}
                title={`LeetCode ${lcBadge.name}`}
                className="absolute top-1/2 -translate-y-1/2 right-6 w-14 h-14 object-contain drop-shadow-md opacity-[0.85] transition-transform duration-300 group-hover:scale-[1.05]"
              />
            )}
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-1.5">
                <img src="/icons/LeetCode_logo_black.webp" className="w-4 h-4 dark:invert opacity-70" alt="LeetCode" />
                <p className="cj-stat-label mb-0 uppercase tracking-wider">LeetCode Peak</p>
              </div>
              <div className="w-5 h-0.5 bg-[#5e6ad2] mb-3 rounded-full opacity-80 transition-all duration-300 group-hover:w-[40%]" />
              <div className="cj-stat-value text-lc tabular-nums" style={{ fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700 }}>
                {stats?.leetcode?.maxRating != null ? lcMaxRating : "—"}
              </div>
              {stats?.leetcode?.topPercentage != null && (
                <p className="cj-stat-sub">Top {stats.leetcode.topPercentage}%</p>
              )}
              {lcBadge && (
                <p className="cj-stat-sub font-medium capitalize mt-0.5">{lcBadge.name}</p>
              )}
            </CardContent>
          </Card>

          {/* Codeforces max rating */}
          <Card className="cj-stat-card relative group transition-all duration-300">
            <ProfileLink url={`https://codeforces.com/profile/${CF_USER}`} label="Codeforces" />
            <div className="absolute top-1/2 -translate-y-1/2 right-6 w-14 h-14 flex items-center justify-center rounded-full bg-[#e87a36]/10 border border-[#e87a36]/20 shadow-inner opacity-[0.85] transition-transform duration-300 group-hover:scale-[1.05]">
              <svg viewBox="0 0 24 24" className="w-8 h-8 drop-shadow-sm" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="10" width="4" height="11" rx="1" fill="#e87a36" className="opacity-90" />
                <rect x="10" y="3" width="4" height="18" rx="1" fill="#3182ce" className="opacity-90" />
                <rect x="17" y="7" width="4" height="14" rx="1" fill="#ecc94b" className="opacity-90" />
              </svg>
            </div>
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-1.5">
                <img src="/icons/codeforces.webp" className="w-4 h-4 opacity-70" alt="Codeforces" />
                <p className="cj-stat-label mb-0 uppercase tracking-wider">Codeforces Peak</p>
              </div>
              <div className="w-5 h-0.5 bg-[#e87a36] mb-3 rounded-full opacity-80 transition-all duration-300 group-hover:w-[40%]" />
              <div className="cj-stat-value text-cf tabular-nums" style={{ fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700 }}>
                {stats?.codeforces?.maxRating != null ? cfMaxRating : "—"}
              </div>
              {stats?.codeforces?.maxRankTitle && (
                <p className="cj-stat-sub font-medium">{stats.codeforces.maxRankTitle}</p>
              )}
            </CardContent>
          </Card>

          {/* Total Solved */}
          <Card className="cj-stat-card relative group transition-all duration-300">
            <div className="absolute top-1/2 -translate-y-1/2 right-6 w-14 h-14 flex items-center justify-center rounded-full bg-indigo-500/10 border border-indigo-500/20 shadow-inner opacity-[0.85] transition-transform duration-300 group-hover:scale-[1.05]">
              <Code2 className="w-7 h-7 text-indigo-500 dark:text-indigo-400 drop-shadow-sm opacity-90" />
            </div>
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-1.5">
                <Monitor className="w-4 h-4 text-indigo-500 opacity-70" />
                <p className="cj-stat-label mb-0 uppercase tracking-wider">Total Problems Solved</p>
              </div>
              <div className="w-5 h-0.5 bg-indigo-500 mb-3 rounded-full opacity-80 transition-all duration-300 group-hover:w-[40%]" />
              <div className="cj-stat-value tabular-nums text-foreground" style={{ fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700 }}>
                {stats?.totalSolvedAllPlatforms != null ? totalSolved : "—"}
              </div>
              <p className="cj-stat-sub opacity-60">LeetCode &bull; Codeforces &bull; CodeChef &bull; GeeksforGeeks</p>
            </CardContent>
          </Card>

          {/* Total Contests */}
          <Card className="cj-stat-card relative group transition-all duration-300">
            <div className="absolute top-1/2 -translate-y-1/2 right-6 w-14 h-14 flex items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-500/20 shadow-inner opacity-[0.85] transition-transform duration-300 group-hover:scale-[1.05]">
              <Trophy className="w-7 h-7 text-emerald-500 dark:text-emerald-400 drop-shadow-sm opacity-90" />
            </div>
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-1.5">
                <Flame className="w-4 h-4 text-emerald-500 opacity-70" />
                <p className="cj-stat-label mb-0 uppercase tracking-wider">Total Contests</p>
              </div>
              <div className="w-5 h-0.5 bg-emerald-500 mb-3 rounded-full opacity-80 transition-all duration-300 group-hover:w-[40%]" />
              <div className="cj-stat-value tabular-nums text-foreground" style={{ fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700 }}>
                {totalContestsCount != null ? totalContests : "—"}
              </div>
              <p className="cj-stat-sub opacity-60">LeetCode &bull; Codeforces &bull; CodeChef</p>
            </CardContent>
          </Card>
        </div>

        {/* Rating Trend Charts */}
        <div ref={chartsRowRef} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 items-stretch">

          {/* LeetCode Rating History */}
          <Card className="cj-chart-card flex flex-col h-full">
            <CardHeader className="pb-2 flex flex-row items-center justify-between min-h-[48px]">
              <CardTitle className="flex items-center gap-2 text-base">
                <TrendingUp className="w-4 h-4 text-lc-icon" />
                LeetCode Rating
              </CardTitle>
              {lcHovered && (
                <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-medium text-foreground text-right transition-opacity">
                  <span className="text-muted-foreground truncate max-w-[120px] sm:max-w-[200px]">{lcHovered.contestName}</span>
                  <span className="text-muted-foreground/60 hidden sm:inline-block">&bull; {lcHovered.fullDate || lcHovered.date} &bull;</span>
                  <span className="font-bold">{lcHovered.rating}</span>
                  <span className="text-muted-foreground/60">&bull;</span>
                  <span className={`font-bold ${lcHovered.ratingChange >= 0 ? "text-green-500" : "text-red-500"}`}>
                    {lcHovered.ratingChange > 0 ? "+" : ""}{lcHovered.ratingChange}
                  </span>
                </div>
              )}
            </CardHeader>
            <CardContent>
              {lcChartData.length > 0 ? (
                chartsInView ? (
                  <div className="animate-in fade-in duration-300">
                    <ResponsiveContainer width="100%" height={195}>
                      <AreaChart
                        data={lcChartData}
                        margin={{ left: 0, right: 12, top: 6, bottom: 12 }}
                        onMouseMove={(e: ChartMouseEvent) => {
                          if (e.isTooltipActive && e.activePayload) {
                            setLcHovered(e.activePayload[0].payload);
                          } else {
                            setLcHovered(null);
                          }
                        }}
                        onMouseLeave={() => setLcHovered(null)}
                      >
                        <defs>
                          <clipPath id="lcLineGrowClip">
                            <rect x="0" y="0" width={`${lineDrawPercent}%`} height="100%" />
                          </clipPath>
                          <linearGradient id="strokeLc" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="#38bdf8" />
                            <stop offset="35%" stopColor="#5e6ad2" />
                            <stop offset="72%" stopColor="#a855f7" />
                            <stop offset="100%" stopColor="#ec4899" />
                          </linearGradient>
                          <linearGradient id="colorLc" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.26} />
                            <stop offset="55%" stopColor="#5e6ad2" stopOpacity={0.1} />
                            <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--foreground)/0.04)" vertical={false} />
                        <XAxis
                          dataKey="date"
                          stroke="hsl(var(--muted-foreground))"
                          fontSize={10}
                          interval={xAxisInterval(lcChartData.length)}
                          tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }}
                          tickLine={false}
                          axisLine={false}
                        />
                        <YAxis
                          stroke="hsl(var(--muted-foreground))"
                          fontSize={10}
                          tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }}
                          tickLine={false}
                          axisLine={false}
                          domain={["auto", "auto"]}
                        />
                        <Tooltip content={<></>} cursor={{ stroke: "hsl(var(--muted-foreground)/0.2)", strokeWidth: 1, strokeDasharray: "4 4" }} />
                        {lcRankLine && (
                          <ReferenceLine y={lcRankLine.y} stroke="hsl(var(--muted-foreground)/0.3)" strokeDasharray="4 4" label={{ position: 'insideTopLeft', value: lcRankLine.label, fill: 'hsl(var(--muted-foreground)/0.7)', fontSize: 10 }} />
                        )}
                        {/* Stage 2: Gradient Area beneath line (illuminates after line is drawn) */}
                        <Area
                          type="monotone"
                          dataKey="rating"
                          stroke="none"
                          fill="url(#colorLc)"
                          fillOpacity={areaOpacity}
                          isAnimationActive={false}
                          activeDot={false}
                        />
                        {/* Stage 1: Animated curve drawing from origin to current rating */}
                        <Area
                          type="monotone"
                          dataKey="rating"
                          stroke="url(#strokeLc)"
                          fill="none"
                          fillOpacity={0}
                          strokeWidth={2.5}
                          strokeLinecap="round"
                          isAnimationActive={false}
                          clipPath="url(#lcLineGrowClip)"
                          activeDot={{ r: 4, fill: "#a855f7", stroke: "transparent" }}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <div className="h-[195px]" aria-hidden="true" />
                )
              ) : (
                <div className="h-[195px] flex items-center justify-center text-muted-foreground text-sm">
                  No data available
                </div>
              )}
            </CardContent>
          </Card>

          {/* Codeforces Rating History */}
          <Card className="cj-chart-card flex flex-col h-full">
            <CardHeader className="pb-2 flex flex-row items-center justify-between min-h-[48px]">
              <CardTitle className="flex items-center gap-2 text-base">
                <TrendingUp className="w-4 h-4 text-cf-icon" />
                Codeforces Rating
              </CardTitle>
              {cfHovered && (
                <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-medium text-foreground text-right transition-opacity">
                  <span className="text-muted-foreground truncate max-w-[120px] sm:max-w-[200px]">{cfHovered.contestName}</span>
                  <span className="text-muted-foreground/60 hidden sm:inline-block">&bull; {cfHovered.fullDate || cfHovered.date} &bull;</span>
                  <span className="font-bold">{cfHovered.rating}</span>
                  <span className="text-muted-foreground/60">&bull;</span>
                  <span className={`font-bold ${cfHovered.ratingChange >= 0 ? "text-green-500" : "text-red-500"}`}>
                    {cfHovered.ratingChange > 0 ? "+" : ""}{cfHovered.ratingChange}
                  </span>
                </div>
              )}
            </CardHeader>
            <CardContent>
              {cfChartData.length > 0 ? (
                chartsInView ? (
                  <div className="animate-in fade-in duration-300">
                    <ResponsiveContainer width="100%" height={195}>
                      <AreaChart
                        data={cfChartData}
                        margin={{ left: 0, right: 12, top: 6, bottom: 12 }}
                        onMouseMove={(e: ChartMouseEvent) => {
                          if (e.isTooltipActive && e.activePayload) {
                            setCfHovered(e.activePayload[0].payload);
                          } else {
                            setCfHovered(null);
                          }
                        }}
                        onMouseLeave={() => setCfHovered(null)}
                      >
                        <defs>
                          <clipPath id="cfLineGrowClip">
                            <rect x="0" y="0" width={`${lineDrawPercent}%`} height="100%" />
                          </clipPath>
                          <linearGradient id="strokeCf" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="#f59e0b" />
                            <stop offset="38%" stopColor="#e87a36" />
                            <stop offset="72%" stopColor="#ec4899" />
                            <stop offset="100%" stopColor="#06b6d4" />
                          </linearGradient>
                          <linearGradient id="colorCf" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#e87a36" stopOpacity={0.25} />
                            <stop offset="55%" stopColor="#ec4899" stopOpacity={0.09} />
                            <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--foreground)/0.04)" vertical={false} />
                        <XAxis
                          dataKey="date"
                          stroke="hsl(var(--muted-foreground))"
                          fontSize={10}
                          interval={xAxisInterval(cfChartData.length)}
                          tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }}
                          tickLine={false}
                          axisLine={false}
                        />
                        <YAxis
                          stroke="hsl(var(--muted-foreground))"
                          fontSize={10}
                          tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }}
                          tickLine={false}
                          axisLine={false}
                          domain={["auto", "auto"]}
                        />
                        <Tooltip content={<></>} cursor={{ stroke: "hsl(var(--muted-foreground)/0.2)", strokeWidth: 1, strokeDasharray: "4 4" }} />
                        {cfRankLine && (
                          <ReferenceLine y={cfRankLine.y} stroke="hsl(var(--muted-foreground)/0.3)" strokeDasharray="4 4" label={{ position: 'insideTopLeft', value: cfRankLine.label, fill: 'hsl(var(--muted-foreground)/0.7)', fontSize: 10 }} />
                        )}
                        {/* Stage 2: Gradient Area beneath line (illuminates after line is drawn) */}
                        <Area
                          type="monotone"
                          dataKey="rating"
                          stroke="none"
                          fill="url(#colorCf)"
                          fillOpacity={areaOpacity}
                          isAnimationActive={false}
                          activeDot={false}
                        />
                        {/* Stage 1: Animated curve drawing from origin to current rating */}
                        <Area
                          type="monotone"
                          dataKey="rating"
                          stroke="url(#strokeCf)"
                          fill="none"
                          fillOpacity={0}
                          strokeWidth={2.5}
                          strokeLinecap="round"
                          isAnimationActive={false}
                          clipPath="url(#cfLineGrowClip)"
                          activeDot={{ r: 4, fill: "#06b6d4", stroke: "transparent" }}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <div className="h-[195px]" aria-hidden="true" />
                )
              ) : (
                <div className="h-[195px] flex items-center justify-center text-muted-foreground text-sm">
                  No data available
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Difficulty Breakdown */}
        {donutData.length > 0 && (
          <div className="mb-6">
            <Card className="cj-chart-card">
              <CardHeader className="pb-2 flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Target className="w-4 h-4 text-lc-icon" />
                  Problem Breakdown
                </CardTitle>
                <div className="text-xs text-muted-foreground bg-foreground/5 px-2.5 py-1 rounded-md font-medium border border-border/40">
                  <span className="font-bold text-foreground mr-1">{activeDaysCount > 0 ? activeDaysCount : "â€”"}</span>
                  Active Days
                </div>
              </CardHeader>
              <CardContent className="pt-4 pb-4">
                <div className="flex flex-col gap-4 w-full">
                  {/* Metrics Row */}
                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <div className="flex flex-col">
                      <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Total (LeetCode)</span>
                      <span className="text-3xl font-bold tracking-tight">{lc?.totalSolved ?? "—"}</span>
                    </div>
                    <div className="flex flex-wrap gap-4 md:gap-8">
                      {donutData.map((item, i) => (
                        <div key={i} className="flex flex-col items-end">
                          <div className="flex items-center gap-1.5">
                            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                            <span className="text-sm font-medium text-muted-foreground">{item.name}</span>
                          </div>
                          <span className="text-xl font-bold tabular-nums mt-0.5">{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Horizontal Progress Bar */}
                  <div className="h-3 w-full bg-muted/50 rounded-full overflow-hidden flex gap-0.5">
                    {donutData.map((item, i) => {
                      const total = lc?.totalSolved || 1;
                      const width = `${(item.value / total) * 100}%`;
                      if (item.value === 0) return null;
                      return (
                        <div
                          key={i}
                          className="h-full transition-all duration-1000 ease-out hover:brightness-110 cursor-pointer"
                          style={{ width, backgroundColor: item.color }}
                          title={`${item.name}: ${item.value}`}
                        />
                      );
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Notable Achievements */}
        <div className="mb-6">
          <Card className="cj-chart-card">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-base">
                <Trophy className="w-4 h-4 text-yellow-500" />
                Notable Achievements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start gap-4 p-4 rounded-xl bg-background/50 border border-border/50 hover:border-primary/50 transition-colors">
                  <div className="w-10 h-10 rounded bg-slate-100/80 dark:bg-slate-200/90 flex items-center justify-center shrink-0 mt-0.5 p-1.5 shadow-sm border border-border/50">
                    <img src="/icons/Meta_Logo.webp" alt="Meta" className="w-full h-full object-contain scale-[1.2]" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-semibold text-foreground">Meta Hacker Cup</h4>
                      <button
                        onClick={() => setActiveCert("/achievements/Meta_HackerCup_2025_certificate_img.webp")}
                        className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-blue-500 hover:text-blue-600 transition-colors"
                      >
                        <ExternalLink className="w-3 h-3" />
                        Certificate
                      </button>
                    </div>
                    <p className="text-xs sm:text-[13px] text-muted-foreground mt-1 leading-snug">
                      Round 2 Qualifier &bull; Global Rank 3,172 (AIR 875).
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-background/50 border border-border/50 hover:border-primary/50 transition-colors">
                  <div className="w-10 h-10 rounded bg-slate-100/80 dark:bg-slate-200/90 flex items-center justify-center shrink-0 mt-0.5 p-1 shadow-sm border border-border/50">
                    <img src="/icons/Flipkart-Logo-webp.webp" alt="Flipkart" className="w-full h-full object-contain scale-[1.2]" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <h4 className="text-sm font-semibold text-foreground">Flipkart GRiD 7.0 & 8.0</h4>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setActiveCert("/achievements/Flipkart7.0_certificate.webp")}
                          className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-blue-500 hover:text-blue-600 transition-colors"
                        >
                          <ExternalLink className="w-3 h-3" />
                          GRiD 7.0
                        </button>
                        <span className="text-muted-foreground/40 text-[10px]">•</span>
                        <button
                          onClick={() => setActiveCert("/achievements/Flipkart Grid 8.0 certificate.webp")}
                          className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-blue-500 hover:text-blue-600 transition-colors"
                        >
                          <ExternalLink className="w-3 h-3" />
                          GRiD 8.0
                        </button>
                      </div>
                    </div>
                    <p className="text-xs sm:text-[13px] text-muted-foreground mt-1 leading-snug">
                      2&times; Semi-Finalist (7.0 &amp; 8.0) &bull; Top 0.5% of 170K+ entrants.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-background/50 border border-border/50 hover:border-primary/50 transition-colors">
                  <div className="w-10 h-10 rounded bg-slate-100/80 dark:bg-slate-200/90 flex items-center justify-center shrink-0 mt-0.5 p-1.5 shadow-sm border border-border/50">
                    <img src="/icons/adobe-logo-webp.webp" alt="Adobe" className="w-full h-full object-contain" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <h4 className="text-sm font-semibold text-foreground">Adobe University Hackathon</h4>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setActiveCert("/achievements/Adobe-University-Hackthon-Certificate.png")}
                          className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-blue-500 hover:text-blue-600 transition-colors"
                        >
                          <ExternalLink className="w-3 h-3" />
                          Certificate
                        </button>
                        <span className="text-muted-foreground/40 text-[10px]">•</span>
                        <button
                          onClick={() => setActiveCert("/achievements/Adobe-University-Hackathon-Round2-Confirmation-mail.png")}
                          className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-blue-500 hover:text-blue-600 transition-colors"
                        >
                          <ExternalLink className="w-3 h-3" />
                          Round 2 Mail
                        </button>
                      </div>
                    </div>
                    <p className="text-xs sm:text-[13px] text-muted-foreground mt-1 leading-snug">
                      Round 2 Shortlist &bull; Top 1.5% of 301K+ global applicants.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-background/50 border border-border/50 hover:border-primary/50 transition-colors">
                  <div className="w-10 h-10 rounded bg-slate-100/80 dark:bg-slate-200/90 flex items-center justify-center shrink-0 mt-0.5 p-1.5 shadow-sm border border-border/50">
                    <img src="/icons/gdg-logo.svg" alt="Google Developer Groups" className="w-full h-full object-contain" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-semibold text-foreground">CodeStorms (GDG)</h4>
                      <button
                        onClick={() => setActiveCert("/achievements/Codestorm Certificate of Achievement.png")}
                        className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-blue-500 hover:text-blue-600 transition-colors"
                      >
                        <ExternalLink className="w-3 h-3" />
                        Certificate
                      </button>
                    </div>
                    <p className="text-xs sm:text-[13px] text-muted-foreground mt-1 leading-snug">
                      3rd Place &bull; NIT Jalandhar flagship coding contest (GDG).
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* â”€â”€ Coding Activity Heatmap â”€â”€ */}
        <Card className="cj-chart-card mb-6">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base">
              <Flame className="w-4 h-4 text-orange-400" />
              Coding Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto pb-4">
              <div className="min-w-[700px] relative" ref={heatmapRef}>
                <CalendarHeatmap
                  startDate={new Date(new Date().setFullYear(new Date().getFullYear() - 1))}
                  endDate={new Date()}
                  values={heatmapValues}
                  classForValue={(value) => {
                    if (!value || value.count === 0) return "color-empty";
                    return `color-scale-${Math.min(Math.ceil(value.count / 2), 4)}`;
                  }}
                  tooltipDataAttrs={(value) => {
                    if (!value || !value.date) return {};
                    const d = new Date(value.date);
                    const formatted = d.toLocaleString(undefined, { month: "short", day: "numeric", year: "numeric" });
                    const c = value.count ?? 0;
                    const plural = c === 1 ? "submission" : "submissions";
                    return {
                      ["data-date"]: value.date,
                      ["data-count"]: String(c),
                      ["data-title"]: `${c} ${plural} on ${formatted}`,
                    } as unknown as Record<string, string>;
                  }}
                  showWeekdayLabels
                />
                {tooltip.visible && (
                  <div
                    ref={tooltipRef}
                    className="pointer-events-none z-50 rounded px-3 py-1.5 text-xs bg-card border border-border shadow-lg max-w-xs break-words"
                    style={{ position: "absolute", left: tooltip.left, top: tooltip.top }}
                  >
                    {tooltip.text}
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Status Footer */}
        {(stats?.codechef || stats?.gfg) && (
          <div className="flex flex-col items-center justify-center gap-1 text-center mt-6 text-xs sm:text-[13px] leading-relaxed text-[#4B5563] dark:text-[#9CA3AF] font-normal">
            <div className="flex items-center justify-center gap-2 flex-wrap">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse flex-shrink-0" />
              <span>
                Active also on{" "}
                <a
                  href={`https://www.codechef.com/users/${CC_USER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#374151] dark:text-[#E5E7EB] hover:text-primary transition-colors underline underline-offset-2"
                >
                  CodeChef
                </a>
                {stats.codechef?.stars && ` (${stats.codechef.stars}`}
                {stats.codechef?.maxRating != null && `, peak rating ${stats.codechef.maxRating}`}
                {stats.codechef?.contestsCount != null && `, ${stats.codechef.contestsCount} contests`}
                {(stats.codechef?.stars || stats.codechef?.maxRating != null) && ")"}
                {stats.gfg?.totalSolved != null && (
                  <>
                    {" "}and{" "}
                    <a
                      href={`https://www.geeksforgeeks.org/user/${GFG_USER}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-[#374151] dark:text-[#E5E7EB] hover:text-primary transition-colors underline underline-offset-2"
                    >
                      GeeksforGeeks
                    </a>
                    {` (${stats.gfg.totalSolved}+ solved)`}
                  </>
                )}
              </span>
            </div>
            <div className="text-[#9CA3AF] dark:text-[#6B7280] text-[12px] font-normal">
              Last auto-synced {fmtRelative(stats?.lastUpdated ?? null)}
            </div>
          </div>
        )}
      </div>

      {/* â”€â”€ Fullscreen Certificate Modal â”€â”€ */}
      {activeCert && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center premium-overlay p-4 animate-in fade-in duration-200"
          onClick={() => setActiveCert(null)}
        >
          <div className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center">
            <button
              onClick={(e) => { e.stopPropagation(); setActiveCert(null); }}
              className="absolute -top-12 right-0 p-2 text-white/70 hover:text-white transition-colors rounded-full hover:bg-white/10"
              aria-label="Close certificate"
            >
              <X className="w-6 h-6" />
            </button>
            <img
              src={activeCert}
              alt="Achievement Certificate"
              className="w-auto h-auto max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl border border-white/10"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}

      {/* Scoped styles */}
      <style>{`
        /* Stat cards */
        .cj-stat-card {
          border-color: hsl(var(--border) / 0.5);
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
          position: relative;
          overflow: hidden;
        }
        .cj-stat-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 25px -5px rgba(0, 0, 0, 0.15), 0 8px 10px -6px rgba(0, 0, 0, 0.1);
          border-color: #0D1117 !important;
        }
        .dark .cj-stat-card:hover {
          border-color: #ffffff !important;
          box-shadow: 0 12px 25px -5px rgba(255, 255, 255, 0.05), 0 8px 10px -6px rgba(255, 255, 255, 0.02);
        }
        .cj-stat-label {
          font-size: 0.75rem;
          font-weight: 500;
          color: hsl(var(--muted-foreground));
          letter-spacing: 0.04em;
          text-transform: uppercase;
          margin-bottom: 0.5rem;
        }
        .cj-stat-value {
          font-size: 2.5rem;
          font-weight: 700;
          line-height: 1;
          letter-spacing: -0.02em;
          color: hsl(var(--foreground));
          margin-bottom: 0.35rem;
          tabular-nums: all;
          font-variant-numeric: tabular-nums;
        }
        .cj-stat-sub {
          font-size: 0.8rem;
          color: hsl(var(--muted-foreground));
        }

        /* Accent colors */
        .text-lc { color: #5e6ad2; }
        .text-cf { color: #e87a36; }
        .text-lc-icon { color: #5e6ad2; }
        .text-cf-icon { color: #e87a36; }

        /* Chart cards */
        .cj-chart-card {
          background-color: hsl(var(--card));
          border-color: hsl(var(--border) / 0.5);
          border-radius: 1rem;
          transform: translateZ(0);
          transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
        }
        .cj-chart-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px -4px rgba(0, 0, 0, 0.08);
          border-color: hsl(var(--foreground) / 0.3);
        }
        .dark .cj-chart-card:hover {
          box-shadow: 0 8px 20px -4px rgba(0, 0, 0, 0.4);
          border-color: hsl(var(--foreground) / 0.4);
        }

        /* Chart tooltip */
        .cj-tooltip {
          background: hsl(var(--card) / 0.95);
          border: 1px solid hsl(var(--border) / 0.4);
          border-radius: 6px;
          padding: 8px 12px;
          font-size: 0.8rem;
          box-shadow: 0 8px 24px -6px hsl(0 0% 0% / 0.2);
        }
        .cj-tooltip-label {
          color: hsl(var(--muted-foreground));
          font-size: 0.72rem;
          margin-bottom: 2px;
        }
        .cj-tooltip-value {
          color: hsl(var(--foreground));
          font-weight: 600;
          font-size: 0.9rem;
        }

        /* Heatmap grid structure */
        .react-calendar-heatmap rect {
          stroke: rgba(0, 0, 0, 0.04);
          stroke-width: 1px;
          rx: 2px;
          ry: 2px;
        }
        .dark .react-calendar-heatmap rect {
          stroke: rgba(255, 255, 255, 0.04);
        }

        /* Heatmap cell colors â€” blue accent, dual-mode */
        .react-calendar-heatmap .color-empty {
          fill: hsl(var(--muted) / 0.1);
        }
        .react-calendar-heatmap .color-scale-1 {
          fill: hsl(213 94% 68% / 0.4);
        }
        .react-calendar-heatmap .color-scale-2 {
          fill: hsl(213 94% 68% / 0.65);
        }
        .react-calendar-heatmap .color-scale-3 {
          fill: hsl(213 94% 68% / 0.9);
        }
        .react-calendar-heatmap .color-scale-4 {
          fill: hsl(213 94% 68% / 1);
        }
        .react-calendar-heatmap text {
          fill: hsl(var(--muted-foreground));
          font-size: 10px;
        }
        .react-calendar-heatmap rect:hover {
          stroke: hsl(213 94% 68%);
          stroke-width: 2px;
        }

        /* Light mode: slightly more saturated */
        :root .react-calendar-heatmap .color-scale-4 {
          fill: hsl(213 80% 55%);
        }
        .dark .react-calendar-heatmap .color-scale-4 {
          fill: hsl(213 94% 65%);
        }
      `}</style>
    </section>
  );
};

export default CodingDashboard;
