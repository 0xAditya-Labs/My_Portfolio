import { useState, useEffect } from "react";
import { MessageSquarePlus, CheckCircle2, Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { toast } from "@/components/ui/use-toast";

interface FeedbackData {
  rating: number;
  category: string;
  notes: string;
  timestamp: string;
}

const RATINGS = [
  { value: 1, label: "Needs Work", desc: "Noticeable bugs or sluggishness" },
  { value: 2, label: "Fair", desc: "Functional but needs polish" },
  { value: 3, label: "Good", desc: "Solid portfolio and projects" },
  { value: 4, label: "Great", desc: "Very impressive and cohesive" },
  { value: 5, label: "Exceptional", desc: "Benchmark-level engineering & UX" },
];

const CATEGORIES = [
  "Performance & Latency",
  "UI / Micro-interactions",
  "Project Depth & Architecture",
  "Algorithmic & CP Metrics",
  "General Impression",
];

const Feedback = () => {
  const { ref: feedbackRef, isVisible } = useScrollAnimation();
  const [rating, setRating] = useState<number>(5);
  const [hoveredRating, setHoveredRating] = useState<number | null>(null);
  const [category, setCategory] = useState<string>("UI / Micro-interactions");
  const [notes, setNotes] = useState<string>("");
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("portfolio_feedback_entry");
      if (saved) {
        const parsed = JSON.parse(saved) as FeedbackData;
        if (parsed?.rating) {
          setRating(parsed.rating);
          setCategory(parsed.category || "UI / Micro-interactions");
          setNotes(parsed.notes || "");
          setSubmitted(true);
        }
      }
    } catch {
      // ignore localStorage errors
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rating) return;

    setIsSubmitting(true);
    const feedbackPayload: FeedbackData = {
      rating,
      category,
      notes: notes.trim(),
      timestamp: new Date().toISOString(),
    };

    try {
      localStorage.setItem("portfolio_feedback_entry", JSON.stringify(feedbackPayload));
      // Capture via PostHog if available on window
      const win = window as unknown as { posthog?: { capture: (ev: string, data: Record<string, unknown>) => void } };
      if (typeof win.posthog?.capture === "function") {
        win.posthog.capture("portfolio_feedback_submitted", { ...feedbackPayload });
      }
    } catch {
      // ignore
    }

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      toast({
        title: "Feedback Recorded",
        description: "Thank you for the candid critique and suggestions!",
      });
    }, 400);
  };

  const activeRating = hoveredRating ?? rating;
  const activeRatingMeta = RATINGS.find((r) => r.value === activeRating) || RATINGS[4];

  return (
    <section id="feedback" ref={feedbackRef} className="py-16 lg:py-20 bg-transparent">
      <div className="max-w-4xl mx-auto px-6">
        <div className={`text-center mb-10 ${isVisible ? "scroll-animate" : ""}`}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted/60 border border-border/60 text-xs font-mono uppercase tracking-wider text-muted-foreground mb-4">
            <MessageSquarePlus className="w-3.5 h-3.5 text-blue-500" />
            Peer Review & Feedback
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-3">
            Honest Feedback & Critiques
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Critiques, suggestions, or edge cases you discovered — feedback from engineers, designers, and recruiters is invaluable for refinement.
          </p>
        </div>

        <div className={`glass-card rounded-2xl md:rounded-3xl p-6 sm:p-8 md:p-10 border border-border/70 shadow-lg ${isVisible ? "scroll-animate scroll-animate-delay-1" : ""}`}>
          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-foreground">
                Thank You for the Review!
              </h3>
              <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
                Your rating of <strong className="text-foreground">{rating}/5</strong> in <span className="font-mono text-xs px-2 py-0.5 rounded bg-muted border border-border/70 text-foreground">{category}</span> has been saved.
              </p>
              {notes && (
                <div className="mt-4 p-4 rounded-xl bg-muted/30 border border-border/50 max-w-lg mx-auto text-left text-xs sm:text-sm text-muted-foreground italic font-mono">
                  &ldquo;{notes}&rdquo;
                </div>
              )}
              <div className="pt-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSubmitted(false)}
                  className="rounded-full text-xs"
                >
                  Edit or Submit More Feedback
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Rating Scale (1 to 5) */}
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Experience Rating
                  </label>
                  <span className="text-xs font-mono text-muted-foreground transition-all">
                    <span className="font-bold text-foreground">{activeRatingMeta.value} / 5</span> — {activeRatingMeta.label}
                  </span>
                </div>

                <div className="grid grid-cols-5 gap-2 sm:gap-3">
                  {RATINGS.map((item) => {
                    const isSelected = rating === item.value;
                    const isHovered = hoveredRating === item.value;
                    return (
                      <button
                        key={item.value}
                        type="button"
                        onClick={() => setRating(item.value)}
                        onMouseEnter={() => setHoveredRating(item.value)}
                        onMouseLeave={() => setHoveredRating(null)}
                        className={`group relative flex flex-col items-center justify-center py-3.5 px-2 rounded-xl border text-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                          isSelected
                            ? "bg-foreground text-background border-foreground shadow-md -translate-y-0.5"
                            : isHovered
                            ? "bg-muted/80 text-foreground border-foreground/40 -translate-y-0.5"
                            : "bg-muted/30 hover:bg-muted/60 text-muted-foreground hover:text-foreground border-border/70"
                        }`}
                        aria-label={`Rate ${item.value} of 5 - ${item.label}`}
                      >
                        <span className="text-base sm:text-lg font-bold font-mono leading-none mb-1">
                          {item.value}
                        </span>
                        <span className="text-[10px] sm:text-[11px] font-medium tracking-tight truncate max-w-full">
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p className="text-[11px] text-muted-foreground/75 mt-2 text-center sm:text-left italic">
                  {activeRatingMeta.desc}
                </p>
              </div>

              {/* Category selector */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2.5">
                  Primary Focus Area
                </label>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((cat) => {
                    const active = category === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCategory(cat)}
                        className={`text-xs px-3 py-1.5 rounded-lg border transition-all duration-150 ${
                          active
                            ? "bg-blue-500/10 border-blue-500/40 text-blue-600 dark:text-blue-400 font-medium shadow-xs"
                            : "bg-muted/30 hover:bg-muted/60 text-muted-foreground border-border/70"
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Constructive notes */}
              <div>
                <label htmlFor="feedback-notes" className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                  Constructive Critique or Suggestions <span className="font-normal lowercase opacity-70">(optional)</span>
                </label>
                <Textarea
                  id="feedback-notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="What caught your eye? Any latency hitch, design flaw, or question for Aditya?"
                  rows={3}
                  className="resize-none text-sm bg-background/50 border-border/70 focus-visible:ring-1 focus-visible:ring-blue-500"
                />
              </div>

              {/* Submit CTA */}
              <div className="flex items-center justify-between pt-1">
                <span className="text-[11px] text-muted-foreground font-mono flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-amber-500" />
                  Direct engineer-to-engineer review
                </span>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="rounded-full px-6 gap-2 text-xs font-medium bg-foreground text-background hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-all duration-200 shadow-sm"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isSubmitting ? "Recording..." : "Submit Review"}</span>
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Feedback;
