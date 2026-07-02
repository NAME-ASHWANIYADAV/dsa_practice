import React, { useState, useMemo } from "react";
import { 
  ChevronRight, 
  Search, 
  Layers, 
  Filter, 
  CheckCircle2, 
  Bookmark, 
  SlidersHorizontal,
  X
} from "lucide-react";
import { TOPICS, QUESTIONS } from "../data/cheatsheetData";

interface SearchPageProps {
  completedIds: Set<string>;
  bookmarkedIds: Set<string>;
  onSelectQuestion: (questionId: string) => void;
}

export default function SearchPage({
  completedIds,
  bookmarkedIds,
  onSelectQuestion
}: SearchPageProps) {
  
  const [query, setQuery] = useState("");
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<"all" | "done" | "pending" | "bookmarked">("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState<"all" | "easy" | "medium" | "hard">("all");

  // Reset all filters
  const resetFilters = () => {
    setQuery("");
    setSelectedTopicId(null);
    setSelectedStatus("all");
    setSelectedDifficulty("all");
  };

  // Helper to determine difficulty
  const getDifficulty = (num: number) => {
    if (num % 3 === 0) return "hard";
    if (num % 2 === 0) return "medium";
    return "easy";
  };

  // Filter logic
  const filteredQuestions = useMemo(() => {
    return QUESTIONS.filter((q) => {
      // 1. Text Query Filter (Search across title, subtitle, recognition, and memory tricks)
      if (query.trim() !== "") {
        const term = query.toLowerCase();
        const matchesText = 
          q.title.toLowerCase().includes(term) ||
          q.subtitle.toLowerCase().includes(term) ||
          q.id.toLowerCase().includes(term) ||
          `q${q.leetcodeNumber}`.includes(term) ||
          (q.sections.recognition && q.sections.recognition.toLowerCase().includes(term)) ||
          (q.sections.memoryTrick && q.sections.memoryTrick.toLowerCase().includes(term));
        
        if (!matchesText) return false;
      }

      // 2. Topic Filter
      if (selectedTopicId && q.topicId !== selectedTopicId) return false;

      // 3. Status Filter
      if (selectedStatus === "done" && !completedIds.has(q.id)) return false;
      if (selectedStatus === "pending" && completedIds.has(q.id)) return false;
      if (selectedStatus === "bookmarked" && !bookmarkedIds.has(q.id)) return false;

      // 4. Difficulty Filter
      if (selectedDifficulty !== "all" && getDifficulty(q.leetcodeNumber) !== selectedDifficulty) return false;

      return true;
    });
  }, [query, selectedTopicId, selectedStatus, selectedDifficulty, completedIds, bookmarkedIds]);

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-[10px] font-mono tracking-wider text-[#666] uppercase">
        <span>Workspace</span>
        <ChevronRight className="w-3 h-3 text-[#555]" />
        <span className="text-[#C1A35F] font-semibold">Search Engine</span>
      </div>

      {/* Hero Title */}
      <div className="border-b border-[#1A1A1A] pb-6">
        <span className="text-[10px] uppercase tracking-[0.3em] text-[#C1A35F] mb-1">Fuzzy Finder</span>
        <h1 className="font-serif italic text-3xl text-white flex items-center gap-3">
          <Search className="w-6 h-6 text-[#C1A35F] not-italic" />
          <span>Fuzzy Search & Filters</span>
        </h1>
        <p className="text-xs text-[#888] mt-1 font-sans">
          Search across 123 questions by number, name, logic patterns, or memory analogies instantly.
        </p>
      </div>

      {/* Search Input Box */}
      <div className="relative">
        <Search className="w-5.5 h-5.5 text-[#555] absolute left-4.5 top-4" />
        <input 
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Try 'Two Sum', 'sliding window', 'Q53', 'O(1) space'..."
          className="w-full bg-[#121212] border border-[#1A1A1A] focus:border-[#C1A35F] rounded-sm pl-13 pr-12 py-3.5 text-sm md:text-base text-white focus:outline-none focus:ring-1 focus:ring-[#C1A35F]/20 shadow-md font-sans"
        />
        {query && (
          <button 
            onClick={() => setQuery("")}
            className="absolute right-4 top-4.5 p-0.5 rounded-full hover:bg-[#1A1A1A] text-[#888] hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Filters Toolbar Panels */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start bg-[#121212] p-5 rounded-sm border border-[#1A1A1A]">
        
        {/* By Topic Selection */}
        <div className="md:col-span-12 flex flex-col gap-2">
          <span className="text-[10px] font-mono text-[#666] uppercase font-bold tracking-wider flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-[#C1A35F]" />
            <span>Select Topic:</span>
          </span>
          <div className="flex flex-wrap gap-2 max-h-[140px] overflow-y-auto pr-2 py-1">
            <button
              onClick={() => setSelectedTopicId(null)}
              className={`px-3 py-1.5 rounded-sm text-xs font-medium cursor-pointer transition ${
                selectedTopicId === null 
                  ? "bg-[#C1A35F] text-black font-semibold font-serif italic"
                  : "bg-[#0A0A0A] text-[#888] border border-[#1A1A1A] hover:text-white"
              }`}
            >
              All Topics
            </button>
            {TOPICS.map((topic) => (
              <button
                key={topic.id}
                onClick={() => setSelectedTopicId(topic.id)}
                className={`px-3 py-1.5 rounded-sm text-xs font-medium cursor-pointer transition ${
                  selectedTopicId === topic.id 
                    ? "bg-[#C1A35F] text-black font-semibold font-serif italic"
                    : "bg-[#0A0A0A] text-[#888] border border-[#1A1A1A] hover:text-white"
                }`}
              >
                {topic.name}
              </button>
            ))}
          </div>
        </div>

        {/* Status filters */}
        <div className="md:col-span-6 flex flex-col gap-2">
          <span className="text-[10px] font-mono text-[#666] uppercase font-bold tracking-wider flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#00FF41]" />
            <span>By Status:</span>
          </span>
          <div className="flex flex-wrap gap-2">
            {[
              { id: "all", label: "All Statuses" },
              { id: "done", label: "✅ Revised" },
              { id: "pending", label: "⬜ Pending" },
              { id: "bookmarked", label: "📌 Bookmarked" }
            ].map((st) => (
              <button
                key={st.id}
                onClick={() => setSelectedStatus(st.id as any)}
                className={`px-3 py-1.5 rounded-sm text-xs font-medium cursor-pointer transition ${
                  selectedStatus === st.id 
                    ? "bg-[#C1A35F] text-black font-semibold font-serif italic"
                    : "bg-[#0A0A0A] text-[#888] border border-[#1A1A1A] hover:text-white"
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>

        {/* Difficulty filters */}
        <div className="md:col-span-6 flex flex-col gap-2">
          <span className="text-[10px] font-mono text-[#666] uppercase font-bold tracking-wider flex items-center gap-1.5">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#D4B97C]" />
            <span>By Difficulty:</span>
          </span>
          <div className="flex flex-wrap gap-2">
            {[
              { id: "all", label: "All Difficulties" },
              { id: "easy", label: "🟢 Easy" },
              { id: "medium", label: "🟡 Medium" },
              { id: "hard", label: "🔴 Hard" }
            ].map((diff) => (
              <button
                key={diff.id}
                onClick={() => setSelectedDifficulty(diff.id as any)}
                className={`px-3 py-1.5 rounded-sm text-xs font-medium cursor-pointer transition ${
                  selectedDifficulty === diff.id 
                    ? "bg-[#C1A35F] text-black font-semibold font-serif italic"
                    : "bg-[#0A0A0A] text-[#888] border border-[#1A1A1A] hover:text-white"
                }`}
              >
                {diff.label}
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* Results Header Panel */}
      <div className="flex items-center justify-between text-[10px] font-mono tracking-wider text-[#666] uppercase">
        <span>FOUND {filteredQuestions.length} MATCHING RECORDS</span>
        {(query || selectedTopicId || selectedStatus !== "all" || selectedDifficulty !== "all") && (
          <button 
            onClick={resetFilters}
            className="text-[#C1A35F] hover:underline cursor-pointer"
          >
            Clear all filters
          </button>
        )}
      </div>

      {/* Results List */}
      <div className="flex flex-col gap-3">
        {filteredQuestions.length === 0 ? (
          <div className="p-16 text-center border border-[#1A1A1A] rounded-sm bg-[#121212]/30 flex flex-col items-center justify-center gap-3 shadow-inner">
            <X className="w-10 h-10 text-red-500" />
            <span className="text-xs font-semibold text-[#888] uppercase tracking-wider font-mono">No matching records located</span>
            <p className="text-xs text-[#666] font-sans">Try searching broad keywords or clear active topic filters.</p>
          </div>
        ) : (
          filteredQuestions.map((q) => {
            const isDone = completedIds.has(q.id);
            const isBookmarked = bookmarkedIds.has(q.id);
            const diffClass = 
              getDifficulty(q.leetcodeNumber) === "hard" ? "bg-red-500/10 text-red-500 border-red-500/20" :
              getDifficulty(q.leetcodeNumber) === "medium" ? "bg-[#C1A35F]/10 text-[#C1A35F] border-[#C1A35F]/20" :
              "bg-[#00FF41]/10 text-[#00FF41] border-[#00FF41]/20";

            return (
              <div 
                key={q.id}
                onClick={() => onSelectQuestion(q.id)}
                className="bg-[#121212] border border-[#1A1A1A] hover:border-[#C1A35F]/40 rounded-sm p-4 transition cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4 group shadow-md"
              >
                <div className="flex flex-col gap-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[9px] font-mono font-bold tracking-wide uppercase text-[#C1A35F] bg-[#C1A35F]/10 px-2 py-0.5 rounded-sm">{q.topic}</span>
                    <span className="text-[10px] font-mono text-[#666]">#LC {q.leetcodeNumber}</span>
                    <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded-sm border capitalize ${diffClass}`}>
                      {getDifficulty(q.leetcodeNumber)}
                    </span>
                  </div>
                  <h3 className="font-serif font-medium text-white group-hover:text-[#C1A35F] transition text-sm md:text-base truncate mt-0.5">
                    {q.title}
                  </h3>
                  <p className="text-xs text-[#888] font-serif italic">{q.subtitle}</p>
                </div>

                <div className="flex items-center gap-3 shrink-0 self-end md:self-auto">
                  <div className="flex items-center gap-1.5 text-xs">
                    {isBookmarked && (
                      <span className="bg-[#C1A35F]/10 text-[#C1A35F] border border-[#C1A35F]/20 text-[9px] px-1.5 py-0.5 rounded-sm font-mono font-bold">WEAK</span>
                    )}
                    {isDone ? (
                      <span className="bg-[#00FF41]/10 text-[#00FF41] border border-[#00FF41]/20 text-[9px] px-1.5 py-0.5 rounded-sm font-mono font-bold">REVISED</span>
                    ) : (
                      <span className="bg-[#1A1A1A] text-[#666] text-[9px] px-1.5 py-0.5 rounded-sm font-mono font-bold">PENDING</span>
                    )}
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#555] group-hover:text-white group-hover:translate-x-1 transition" />
                </div>
              </div>
            );
          })
        )}
      </div>

    </div>
  );
}
