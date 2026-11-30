import { useEffect, useRef, useState } from "react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import MobileCommandDialog from "@/components/MobileCommandDialog";
import { Briefcase, Mail, Github, Linkedin, Download, Moon, Sun, Loader, Palette, MessageSquareText } from "lucide-react";
import { useTheme } from "next-themes";
import { isHardcodedQuery, queryAI } from "@/lib/aiSearch";

interface SearchResult {
  id: string;
  title: string;
  description?: string;
  category: "project" | "section" | "action" | "ai";
  icon: React.ReactNode;
  action?: () => void;
  content?: string;
}

const askPrompts = [
  "How did you cut vector latency by 69% at Accenture?",
  "Walk me through SwiftCache's 160k QPS architecture",
  "What are your LeetCode, Codeforces & Contest ranks?",
];

const CommandPalette = () => {
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [aiResponseQuery, setAiResponseQuery] = useState<string>("");
  const [aiLoading, setAiLoading] = useState(false);
  const { setTheme, theme } = useTheme();
  const [isMobile, setIsMobile] = useState(false);
  const isMobileRef = useRef(isMobile);
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastAskedRef = useRef<string>("");

  useEffect(() => {
    isMobileRef.current = isMobile;
  }, [isMobile]);

  const projectsData = [
    {
      id: "interlock",
      title: "Interlock",
      description: "Distributed Real-Time Messaging & Automated WebSocket Benchmarking Engine",
      category: "project" as const,
      icon: <Briefcase className="mr-2 h-4 w-4" />,
      action: () => window.open("https://github.com/0xAditya-Labs/Interlock/tree/distributed-backend", "_blank")
    },
    {
      id: "swiftcache",
      title: "SwiftCache",
      description: "Thread-safe concurrent LRU cache server achieving 15,000+ QPS",
      category: "project" as const,
      icon: <Briefcase className="mr-2 h-4 w-4" />,
      action: () => window.open("https://github.com/0xAditya-Labs/SwiftCache", "_blank")
    },
    {
      id: "isp-retention",
      title: "ISP Customer Retention Recommender",
      description: "ML project identifying top churn-risk customers",
      category: "project" as const,
      icon: <Briefcase className="mr-2 h-4 w-4" />,
      action: () => window.open("https://github.com/0xAditya-Labs/ISP-Customer-retention-Recommender", "_blank")
    },
    {
      id: "airline-reservation",
      title: "Airline Reservation System",
      description: "C++ OOP-based airline reservation system",
      category: "project" as const,
      icon: <Briefcase className="mr-2 h-4 w-4" />,
      action: () => window.open("https://github.com/0xAditya-Labs/Airline-Reservation-System-C-OOP-", "_blank")
    },
    {
      id: "analog-side",
      title: "The Analog Side",
      description: "Traditional hand sketches, drawings of Ash Ketchum (Pokémon), and offline creative hobbies",
      category: "project" as const,
      icon: <Palette className="mr-2 h-4 w-4 text-purple-400" />,
      action: () => handleNavigation("#analog-side")
    }
  ];

  const handleAISearch = async (query: string, immediate = false) => {
    const trimmed = query.trim();
    if (!trimmed || (!immediate && isHardcodedQuery(trimmed))) {
      setAiResponse(null);
      setAiResponseQuery("");
      return;
    }

    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }

    if (!immediate && trimmed === lastAskedRef.current && (aiLoading || aiResponseQuery === trimmed)) {
      return;
    }

    lastAskedRef.current = trimmed;
    setAiLoading(true);
    try {
      const response = await queryAI(trimmed);
      setAiResponse(response);
      setAiResponseQuery(trimmed);
    } catch {
      setAiResponse("Unable to process query.");
      setAiResponseQuery(trimmed);
    } finally {
      setAiLoading(false);
    }
  };

  const handlePromptSelect = (prompt: string) => {
    lastAskedRef.current = prompt.trim();
    setSearchQuery(prompt);
    void handleAISearch(prompt, true);
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && searchQuery.trim() && !isHardcodedQuery(searchQuery)) {
      const selectedItem = document.querySelector(
        '[cmdk-item][data-selected="true"], [cmdk-item][aria-selected="true"]'
      );
      if (!selectedItem) {
        e.preventDefault();
        void handleAISearch(searchQuery, true);
      }
    }
  };

  const fuzzySearch = (query: string): SearchResult[] => {
    if (!query.trim()) return [];

    const lowerQuery = query.toLowerCase();
    
    // Secret command to check Gemini API status
    if (lowerQuery === "!status gemini" || lowerQuery === "!gemini") {
      const checkAPI = async () => {
        try {
          await queryAI("test");
          setAiResponse("✅ Gemini API is working correctly!");
        } catch (error) {
          setAiResponse("❌ Gemini API is not responding. Please check your configuration.");
        }
      };
      checkAPI();
      return [];
    }

    const results = projectsData.filter(item => {
      const titleMatch = item.title.toLowerCase().includes(lowerQuery);
      const descMatch = item.description?.toLowerCase().includes(lowerQuery);
      return titleMatch || descMatch;
    }).sort((a, b) => {
      const aTitle = a.title.toLowerCase().includes(lowerQuery);
      const bTitle = b.title.toLowerCase().includes(lowerQuery);
      return aTitle === bTitle ? 0 : aTitle ? -1 : 1;
    });

    return results;
  };

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  useEffect(() => {
    const openHandler = () => setOpen(true);
    window.addEventListener("open-command-palette", openHandler as EventListener);
    return () => window.removeEventListener("open-command-palette", openHandler as EventListener);
  }, []);

  // return focus to FAB on mobile when dialog closes
  useEffect(() => {
    if (!open && isMobile) {
      const fab = document.getElementById('mobile-fab') as HTMLButtonElement | null;
      fab?.focus();
    }
  }, [open, isMobile]);

  const fuzzySearchRef = useRef(fuzzySearch);
  fuzzySearchRef.current = fuzzySearch;

  const handleAISearchRef = useRef(handleAISearch);
  handleAISearchRef.current = handleAISearch;

  useEffect(() => {
    const trimmed = searchQuery.trim();
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }

    // Immediate fuzzy search (no debounce - instant results)
    if (trimmed) {
      const results = fuzzySearchRef.current(searchQuery);
      setSearchResults(results);
    } else {
      setSearchResults([]);
      setAiResponse(null);
      setAiResponseQuery("");
      lastAskedRef.current = "";
      return;
    }

    if (trimmed === lastAskedRef.current) {
      return;
    }

    // Debounced AI search
    const delay = isMobileRef.current ? 1200 : 900;
    debounceTimerRef.current = setTimeout(() => {
      void handleAISearchRef.current(trimmed);
    }, delay);

    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
        debounceTimerRef.current = null;
      }
    };
  }, [searchQuery]);

  const handleNavigation = (href: string) => {
    setOpen(false);
    if (href.startsWith("#")) {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = href;
    }
  };

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 640px)");
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener("change", onChange);
    return () => {
      mq.removeEventListener("change", onChange);
    };
  }, []);

  const trimmedQuery = searchQuery.trim();
  const canAskAI = Boolean(trimmedQuery) && !isHardcodedQuery(trimmedQuery);
  const showAskTrigger =
    canAskAI && !aiLoading && (!aiResponse || aiResponseQuery !== trimmedQuery);

  const commandContent = (
    <>
      <CommandInput
        placeholder="Type a question about Aditya to ask AI for it..."
        value={searchQuery}
        onValueChange={setSearchQuery}
        onKeyDown={handleInputKeyDown}
        endAdornment={
          <span className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 mr-8 rounded-full border border-blue-500/25 bg-blue-500/10 text-[11px] font-mono font-medium text-blue-500 dark:text-blue-400 whitespace-nowrap select-none">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            Ask AI &middot; &crarr;
          </span>
        }
      />
      <CommandList className={isMobile ? "max-h-none flex-1 overflow-y-auto" : "max-h-[380px]"}>
        {!aiResponse && !aiLoading && !canAskAI && (
          <CommandEmpty>
            {trimmedQuery ? "No matching commands." : "Type a question about Aditya or pick an option below."}
          </CommandEmpty>
        )}

        {/* Immediate interactive Ask row while typing or before hitting Enter */}
        {showAskTrigger && (
          <div className="border-b border-border/50">
            <button
              type="button"
              onClick={() => void handleAISearch(trimmedQuery, true)}
              className="w-full flex items-center justify-between gap-3 px-4 py-2.5 text-left text-sm bg-muted/35 hover:bg-muted/70 transition-colors"
            >
              <span className="flex items-center gap-2 min-w-0 text-foreground">
                <MessageSquareText className="h-4 w-4 shrink-0 text-muted-foreground" />
                <span className="truncate">
                  Ask about <span className="font-medium">&ldquo;{trimmedQuery}&rdquo;</span>
                </span>
              </span>
              <kbd className="shrink-0 text-[11px] font-mono text-muted-foreground bg-background px-1.5 py-0.5 rounded border border-border/70">
                Enter &crarr;
              </kbd>
            </button>
          </div>
        )}

        {/* AI Response Section */}
        {canAskAI && (
          <>
            {aiLoading && (
              <>
                <div className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Loader className="h-3.5 w-3.5 animate-spin text-muted-foreground" />
                    <span className="text-xs font-mono text-muted-foreground">Answering from portfolio...</span>
                  </div>
                </div>
                <CommandSeparator />
              </>
            )}
            {aiResponse && aiResponse.trim() && (
              <>
                <div className="px-3 py-2.5 mx-2 my-2 rounded-lg bg-muted/40 border border-border/60">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1">
                    From Aditya&apos;s Profile
                  </div>
                  <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap break-words">
                    {aiResponse}
                  </p>
                  {isMobile && (
                    <div className="sr-only" aria-live="polite">Answer: {aiResponse}</div>
                  )}
                </div>
                <CommandSeparator />
              </>
            )}
          </>
        )}

        {/* Fuzzy Search Results */}
        {searchResults.length > 0 && (
          <>
            <CommandGroup heading="Projects">
              {searchResults.map((result) => (
                <CommandItem
                  key={result.id}
                  onSelect={() => {
                    result.action?.();
                    setOpen(false);
                  }}
                >
                  {result.icon}
                  <div className="flex-1">
                    <div className="font-medium">{result.title}</div>
                    <div className="text-xs text-muted-foreground">{result.description}</div>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandSeparator />
          </>
        )}

        <CommandGroup heading="Ask about Aditya">
          {askPrompts.map((prompt) => (
            <CommandItem
              key={prompt}
              onSelect={() => handlePromptSelect(prompt)}
              className="justify-between gap-3"
            >
              <div className="flex items-center min-w-0">
                <MessageSquareText className="mr-2 h-4 w-4 shrink-0 text-muted-foreground" />
                <span className="truncate">{prompt}</span>
              </div>
              <span className="text-[11px] font-mono text-muted-foreground shrink-0">Ask</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />

        <CommandGroup heading="Navigation">
          <CommandItem onSelect={() => {
            setTheme(theme === "dark" ? "light" : "dark");
            setOpen(false);
          }}>
            {theme === "dark" ? (
              <Sun className="mr-2 h-4 w-4" />
            ) : (
              <Moon className="mr-2 h-4 w-4" />
            )}
            <span>Toggle Theme</span>
          </CommandItem>

          <CommandItem onSelect={() => handleNavigation("#projects")}>
            <Briefcase className="mr-2 h-4 w-4" />
            <span>View Projects</span>
          </CommandItem>
          
          <CommandItem onSelect={() => handleNavigation("#analog-side")}>
            <Palette className="mr-2 h-4 w-4 text-purple-400" />
            <span>The Analog Side (Sketches & Hobbies)</span>
          </CommandItem>
          
          <CommandItem onSelect={() => handleNavigation("#contact")}>
            <Mail className="mr-2 h-4 w-4" />
            <span>Contact Me</span>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Actions">
          <CommandItem onSelect={() => {
            window.open('https://drive.google.com/file/d/12E7e1ekxWTeVEhGxGmEuJIaZjH-E4Ht5/view?usp=sharing', '_blank');
            setOpen(false);
          }}>
            <Download className="mr-2 h-4 w-4" />
            <span>View Resume</span>
          </CommandItem>
          <CommandItem onSelect={() => {
            window.open("https://github.com/0xAditya-Labs", "_blank");
            setOpen(false);
          }}>
            <Github className="mr-2 h-4 w-4" />
            <span>View GitHub</span>
          </CommandItem>
          <CommandItem onSelect={() => {
            window.open("https://www.linkedin.com/in/aditya-chauhan-nitj/", "_blank");
            setOpen(false);
          }}>
            <Linkedin className="mr-2 h-4 w-4" />
            <span>View LinkedIn</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </>
  );

  return (
    <>
      {isMobile ? (
        <MobileCommandDialog open={open} onOpenChange={setOpen} searchValue={searchQuery} onClear={() => setSearchQuery("")}>
          {commandContent}
        </MobileCommandDialog>
      ) : (
        <CommandDialog open={open} onOpenChange={setOpen} searchValue={searchQuery} onClear={() => setSearchQuery("")}>
          {commandContent}
        </CommandDialog>
      )}
    </>
  );
};

export default CommandPalette;
