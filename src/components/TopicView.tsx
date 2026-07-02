import React, { useState, useMemo } from "react";
import { 
  ChevronRight, 
  Layers, 
  CheckCircle2, 
  Bookmark, 
  Award, 
  TrendingUp,
  Eye,
  Filter,
  ArrowUpDown
} from "lucide-react";
import { TOPICS, QUESTIONS } from "../data/cheatsheetData";
import { Question } from "../types";

interface TopicViewProps {
  topicId: string;
  completedIds: Set<string>;
  bookmarkedIds: Set<string>;
  confidenceMap: Record<string, "low" | "medium" | "high">;
  onSelectQuestion: (questionId: string) => void;
  onToggleComplete: (questionId: string, event: React.MouseEvent) => void;
  onToggleBookmark: (questionId: string, event: React.MouseEvent) => void;
}

export default function TopicView({
  topicId,
  completedIds,
  bookmarkedIds,
  confidenceMap,
  onSelectQuestion,
  onToggleComplete,
  onToggleBookmark
}: TopicViewProps) {
  
  const [filter, setFilter] = useState<"all" | "done" | "weak" | "pending">("all");
  const [sortBy, setSortBy] = useState<"default" | "difficulty" | "bookmarked">("default");
  const [hoveredQId, setHoveredQId] = useState<string | null>(null);

  // Retrieve current topic details
  const topic = useMemo(() => {
    return TOPICS.find(t => t.id === topicId) || TOPICS[0];
  }, [topicId]);

  // Retrieve list of questions for this topic
  const topicQuestions = useMemo(() => {
    return QUESTIONS.filter(q => q.topicId === topicId);
  }, [topicId]);

  // Computed metrics
  const totalQuestions = topicQuestions.length;
  const completedQuestions = topicQuestions.filter(q => completedIds.has(q.id)).length;
  const bookmarkedQuestions = topicQuestions.filter(q => bookmarkedIds.has(q.id)).length;
  
  const averageConfidence = useMemo(() => {
    const topicConfs = topicQuestions
      .map(q => confidenceMap[q.id])
      .filter(Boolean);
    if (topicConfs.length === 0) return "—";
    
    const highs = topicConfs.filter(c => c === "high").length;
    const mediums = topicConfs.filter(c => c === "medium").length;
    const lows = topicConfs.filter(c => c === "low").length;
    
    if (highs >= mediums && highs >= lows) return "High 😊";
    if (mediums >= lows) return "Medium 😐";
    return "Low 😟";
  }, [topicQuestions, confidenceMap]);

  // Dynamic taglines per topic
  const getTopicTagline = (id: string) => {
    switch (id) {
      case "arrays_matrix": return "Master standard matrix traversals and complementary hash mapping indexes.";
      case "linked_lists": return "Build standard in-place pointers manipulations and loop detectors.";
      case "trees_bst": return "Master recursive node evaluations and dynamic BST bounds boundaries.";
      case "dynamic_programming": return "Understand state transitions grids, memoization lookup, and bottom-up space reduction.";
      case "trie": return "Perfect letter character nodes prefix trees for superfast string lookups.";
      default: return `Master core patterns for all ${totalQuestions} ${topic.name} interview-grade problems.`;
    }
  };

  // Helper to resolve question difficulty
  const getDifficulty = (q: Question) => {
    if (q.leetcodeNumber % 3 === 0) return { label: "Hard", css: "bg-red-500/10 text-red-500 border-red-500/20" };
    if (q.leetcodeNumber % 2 === 0) return { label: "Medium", css: "bg-[#C1A35F]/10 text-[#C1A35F] border-[#C1A35F]/20" };
    return { label: "Easy", css: "bg-[#00FF41]/10 text-[#00FF41] border-[#00FF41]/20" };
  };

  // Filter & Sort logic
  const processedQuestions = useMemo(() => {
    let result = [...topicQuestions];

    // Filter
    if (filter === "done") {
      result = result.filter(q => completedIds.has(q.id));
    } else if (filter === "weak") {
      result = result.filter(q => bookmarkedIds.has(q.id));
    } else if (filter === "pending") {
      result = result.filter(q => !completedIds.has(q.id));
    }

    // Sort
    if (sortBy === "difficulty") {
      result.sort((a, b) => {
        const diffWeight = { "Easy": 1, "Medium": 2, "Hard": 3 };
        const labelA = getDifficulty(a).label as "Easy" | "Medium" | "Hard";
        const labelB = getDifficulty(b).label as "Easy" | "Medium" | "Hard";
        return diffWeight[labelB] - diffWeight[labelA]; // Hardest first
      });
    } else if (sortBy === "bookmarked") {
      result.sort((a, b) => {
        const bookA = bookmarkedIds.has(a.id) ? 1 : 0;
        const bookB = bookmarkedIds.has(b.id) ? 1 : 0;
        return bookB - bookA;
      });
    }

    return result;
  }, [topicQuestions, filter, sortBy, completedIds, bookmarkedIds]);

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      {/* Breadcrumb Bar */}
      <div className="flex items-center gap-2 text-[10px] font-mono tracking-wider text-[#666] uppercase">
        <span>Workspace</span>
        <ChevronRight className="w-3 h-3 text-[#555]" />
        <span>Topics</span>
        <ChevronRight className="w-3 h-3 text-[#555]" />
        <span className="text-[#C1A35F] font-semibold">{topic.name}</span>
      </div>

      {/* Hero Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#1A1A1A] pb-6">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#C1A35F] mb-1">Topic Taxonomy</span>
          <h1 className="font-serif italic text-3xl text-white flex items-center gap-3">
            <Layers className="w-6 h-6 text-[#C1A35F] not-italic" />
            <span>{topic.name}</span>
          </h1>
          <p className="text-xs text-[#888] mt-1 font-sans">
            {getTopicTagline(topic.id)}
          </p>
        </div>
        <div className="w-full md:w-48 bg-[#121212] h-1.5 rounded-sm overflow-hidden border border-[#1A1A1A] shrink-0 mt-2 md:mt-0">
          <div 
            className="h-full bg-[#C1A35F] rounded-sm transition-all duration-500"
            style={{ width: `${Math.round((completedQuestions / totalQuestions) * 100)}%` }}
          />
        </div>
      </div>

      {/* Topic Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total questions */}
        <div className="bg-[#121212] border border-[#1A1A1A] rounded-sm p-4 flex items-center gap-3.5">
          <Layers className="w-5 h-5 text-[#C1A35F]" />
          <div className="flex flex-col">
            <span className="text-xl font-bold font-mono text-white">{totalQuestions}</span>
            <span className="text-[10px] font-mono tracking-wider text-[#666]">TOTAL MODELS</span>
          </div>
        </div>

        {/* Completed count */}
        <div className="bg-[#121212] border border-[#1A1A1A] rounded-sm p-4 flex items-center gap-3.5">
          <CheckCircle2 className="w-5 h-5 text-[#00FF41]" />
          <div className="flex flex-col">
            <span className="text-xl font-bold font-mono text-[#00FF41]">{completedQuestions}</span>
            <span className="text-[10px] font-mono tracking-wider text-[#666]">REVISED OK</span>
          </div>
        </div>

        {/* Bookmarked weak */}
        <div className="bg-[#121212] border border-[#1A1A1A] rounded-sm p-4 flex items-center gap-3.5">
          <Bookmark className="w-5 h-5 text-[#C1A35F]" />
          <div className="flex flex-col">
            <span className="text-xl font-bold font-mono text-[#C1A35F]">{bookmarkedQuestions}</span>
            <span className="text-[10px] font-mono tracking-wider text-[#666]">BOOKMARKED</span>
          </div>
        </div>

        {/* Avg Confidence */}
        <div className="bg-[#121212] border border-[#1A1A1A] rounded-sm p-4 flex items-center gap-3.5">
          <TrendingUp className="w-5 h-5 text-[#D4B97C]" />
          <div className="flex flex-col">
            <span className="text-xl font-bold font-serif italic text-white">{averageConfidence}</span>
            <span className="text-[10px] font-mono tracking-wider text-[#666]">AVG CONFIDENCE</span>
          </div>
        </div>
      </div>

      {/* Filter and Sort Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1A1A1A] pb-4">
        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto py-1">
          <span className="text-[10px] text-[#555] flex items-center gap-1 font-mono uppercase tracking-wider">
            <Filter className="w-3.5 h-3.5 text-[#555]" />
            <span>Filter:</span>
          </span>
          {[
            { id: "all", label: "All Questions" },
            { id: "done", label: "✅ Revised" },
            { id: "pending", label: "⬜ Pending" },
            { id: "weak", label: "📌 Bookmarks" }
          ].map((pill) => (
            <button
              key={pill.id}
              onClick={() => setFilter(pill.id as any)}
              className={`px-3 py-1.5 rounded-sm text-xs font-medium cursor-pointer transition whitespace-nowrap ${
                filter === pill.id 
                  ? "bg-[#C1A35F] text-black font-semibold font-serif italic"
                  : "bg-[#121212] text-[#888] border border-[#1A1A1A] hover:text-white"
              }`}
            >
              {pill.label}
            </button>
          ))}
        </div>

        {/* Sort Controls */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-[#555] flex items-center gap-1 font-mono uppercase tracking-wider">
            <ArrowUpDown className="w-3.5 h-3.5 text-[#555]" />
            <span>Sort:</span>
          </span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="bg-[#121212] border border-[#1A1A1A] rounded-sm px-2.5 py-1.5 text-xs text-[#D1D1D1] focus:outline-none focus:border-[#C1A35F] cursor-pointer"
          >
            <option value="default">Striver sheet order</option>
            <option value="difficulty">Difficulty (Hard first)</option>
            <option value="bookmarked">Bookmarked first</option>
          </select>
        </div>
      </div>

      {/* Questions list */}
      <div className="flex flex-col gap-3">
        {processedQuestions.length === 0 ? (
          <div className="p-12 text-center border border-[#1A1A1A] rounded-sm bg-[#121212]/30 flex flex-col items-center justify-center gap-3">
            <Eye className="w-8 h-8 text-[#555]" />
            <span className="text-xs font-semibold text-[#888] uppercase tracking-wider font-mono">No matching records located</span>
            <button 
              onClick={() => setFilter("all")}
              className="text-xs text-[#C1A35F] hover:underline uppercase tracking-wide font-mono"
            >
              Reset filters
            </button>
          </div>
        ) : (
          processedQuestions.map((q) => {
            const isDone = completedIds.has(q.id);
            const isBookmarked = bookmarkedIds.has(q.id);
            const diff = getDifficulty(q);
            const isHovered = hoveredQId === q.id;
 
            return (
              <div 
                key={q.id}
                onClick={() => onSelectQuestion(q.id)}
                onMouseEnter={() => setHoveredQId(q.id)}
                onMouseLeave={() => setHoveredQId(null)}
                className="bg-[#121212] border border-[#1A1A1A] hover:border-[#C1A35F]/40 rounded-sm p-4.5 transition cursor-pointer flex flex-col gap-3 relative shadow-md group"
              >
                <div className="flex justify-between items-start gap-4">
                  <div className="flex gap-3 items-center min-w-0">
                    {/* Completion Checkbox */}
                    <button
                      onClick={(e) => onToggleComplete(q.id, e)}
                      className={`w-4 h-4 rounded-sm border flex items-center justify-center transition ${
                        isDone 
                          ? "bg-[#00FF41] border-[#00FF41] text-black" 
                          : "border-[#1A1A1A] hover:border-[#C1A35F] text-transparent"
                      }`}
                      aria-label={isDone ? "Mark as pending" : "Mark as done"}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    </button>
 
                    <div className="flex flex-col min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] font-mono text-[#666]">#LC {q.leetcodeNumber}</span>
                        <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded-sm border ${diff.css}`}>
                          {diff.label}
                        </span>
                      </div>
                      <h3 className="font-serif font-medium text-white group-hover:text-[#C1A35F] transition text-sm md:text-base truncate mt-0.5">
                        {q.title}
                      </h3>
                      <p className="text-xs text-[#888] font-serif italic">{q.subtitle}</p>
                    </div>
                  </div>
 
                  {/* Bookmark and Arrow controls */}
                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      onClick={(e) => onToggleBookmark(q.id, e)}
                      className={`p-1.5 rounded-sm border transition ${
                        isBookmarked 
                          ? "bg-[#C1A35F]/10 border-[#C1A35F]/30 text-[#C1A35F]" 
                          : "border-[#1A1A1A] text-[#666] hover:text-white"
                      }`}
                      aria-label={isBookmarked ? "Remove Bookmark" : "Add Bookmark"}
                    >
                      <Bookmark className="w-4 h-4 shrink-0" />
                    </button>
                    <ChevronRight className="w-5 h-5 text-[#555] group-hover:text-white group-hover:translate-x-1 transition" />
                  </div>
                </div>
 
                {/* Quick Peek on Hover */}
                {isHovered && q.sections.recognition && (
                  <div className="mt-2.5 p-3 rounded-sm bg-[#0A0A0A] border border-[#1A1A1A]/80 text-xs text-[#D1D1D1] animate-fade-in border-l-2 border-l-[#C1A35F]">
                    <span className="font-semibold text-[#C1A35F] block mb-1 font-mono uppercase tracking-widest text-[9px]">
                      🎯 Pattern Recognition Quick Peek:
                    </span>
                    <p className="leading-relaxed font-serif text-[#D1D1D1]">
                      {q.sections.recognition}
                    </p>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
