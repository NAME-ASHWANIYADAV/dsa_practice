import React, { useMemo } from "react";
import { 
  ChevronRight, 
  BarChart2, 
  Layers, 
  CheckCircle2, 
  Award, 
  Activity,
  Flame,
  Clock
} from "lucide-react";
import { QUESTIONS, TOPICS } from "../data/cheatsheetData";

interface ProgressTrackerProps {
  completedIds: Set<string>;
  bookmarkedIds: Set<string>;
  confidenceMap: Record<string, "low" | "medium" | "high">;
  onSelectQuestion: (questionId: string) => void;
}

export default function ProgressTracker({
  completedIds,
  bookmarkedIds,
  confidenceMap,
  onSelectQuestion
}: ProgressTrackerProps) {
  
  // Calculate analytics metrics
  const totalCount = QUESTIONS.length;
  const completedCount = completedIds.size;
  const completionPercentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const confidenceBreakdown = useMemo(() => {
    let high = 0;
    let medium = 0;
    let low = 0;
    let notSet = 0;

    QUESTIONS.forEach((q) => {
      if (completedIds.has(q.id)) {
        const conf = confidenceMap[q.id];
        if (conf === "high") high++;
        else if (conf === "medium") medium++;
        else if (conf === "low") low++;
        else notSet++;
      }
    });

    return { high, medium, low, notSet };
  }, [completedIds, confidenceMap]);

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-[10px] font-mono tracking-wider text-[#666] uppercase">
        <span>Workspace</span>
        <ChevronRight className="w-3 h-3 text-[#555]" />
        <span className="text-[#C1A35F] font-semibold">Progress Tracker</span>
      </div>

      {/* Hero Header */}
      <div className="border-b border-[#1A1A1A] pb-6">
        <span className="text-[10px] uppercase tracking-[0.3em] text-[#C1A35F] mb-1">Performance Logs</span>
        <h1 className="font-serif italic text-3xl text-white flex items-center gap-3">
          <BarChart2 className="w-6 h-6 text-[#C1A35F] not-italic" />
          <span>Analytics & 123-Heatmap</span>
        </h1>
        <p className="text-xs text-[#888] mt-1 font-sans">
          Trace your mastery levels. Click on any heat block to launch direct question revision.
        </p>
      </div>

      {/* Quick Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Complete % */}
        <div className="bg-[#121212] border border-[#1A1A1A] rounded-sm p-5 flex items-center gap-4 shadow-sm">
          <div className="w-12 h-12 rounded-full border-4 border-[#1A1A1A] border-t-[#C1A35F] flex items-center justify-center font-mono font-bold text-[#C1A35F] text-sm shrink-0">
            {completionPercentage}%
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-white">Total Completion</span>
            <span className="text-xs text-[#888] font-sans mt-0.5">{completedCount} of {totalCount} questions done</span>
          </div>
        </div>

        {/* Confidence state */}
        <div className="bg-[#121212] border border-[#1A1A1A] rounded-sm p-5 flex flex-col gap-2.5 shadow-sm">
          <span className="text-[10px] font-mono text-[#666] uppercase font-bold tracking-wider">CONFIDENCE SPREAD:</span>
          <div className="flex items-center gap-2.5 text-xs">
            <span className="text-[#00FF41] font-bold">😊 High: {confidenceBreakdown.high}</span>
            <span className="text-[#C1A35F] font-bold">😐 Med: {confidenceBreakdown.medium}</span>
            <span className="text-red-500 font-bold">😟 Low: {confidenceBreakdown.low}</span>
          </div>
        </div>

        {/* Weak Bookmarked */}
        <div className="bg-[#121212] border border-[#1A1A1A] rounded-sm p-5 flex items-center gap-4 shadow-sm">
          <div className="w-10 h-10 rounded-sm bg-[#C1A35F]/10 border border-[#C1A35F]/20 flex items-center justify-center text-[#C1A35F] font-mono font-bold shrink-0 text-base">
            {bookmarkedIds.size}
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-white">Weak Spot Flags</span>
            <span className="text-xs text-[#888] font-sans mt-0.5">Flagged for patterns recurrence reviews</span>
          </div>
        </div>
      </div>

      {/* 123-Heatmap Grid Box */}
      <div className="bg-[#121212] border border-[#1A1A1A] rounded-sm p-6 flex flex-col gap-4 shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#1A1A1A]/50 pb-3">
          <div>
            <h3 className="font-serif text-[#C1A35F] font-medium text-sm tracking-wide uppercase">
              🎯 THE 123 DSA HEATMAP
            </h3>
            <p className="text-xs text-[#888] font-sans mt-0.5">
              Click any square block representing questions Q1 to Q123.
            </p>
          </div>

          {/* Color Legend */}
          <div className="flex items-center gap-3.5 text-[10px] font-mono text-[#666] flex-wrap">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-sm bg-[#0A0A0A] border border-[#1A1A1A]" />
              <span>Pending</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-sm bg-[#00FF41]" />
              <span>High Confidence ✓</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-sm bg-[#C1A35F]" />
              <span>Medium Confidence ✓</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-sm bg-red-500" />
              <span>Low Confidence ✓</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-sm bg-[#D4B97C]" />
              <span>Done (unrated) ✓</span>
            </div>
          </div>
        </div>

        {/* Interactive Heat Blocks */}
        <div className="grid grid-cols-6 sm:grid-cols-10 md:grid-cols-12 lg:grid-cols-15 gap-2.5 py-2">
          {QUESTIONS.map((q) => {
            const isDone = completedIds.has(q.id);
            const conf = confidenceMap[q.id];
            
            // Color mapping
            let bgClass = "bg-[#0A0A0A] border border-[#1A1A1A] text-[#666] hover:border-[#C1A35F]/40";
            if (isDone) {
              if (conf === "high") bgClass = "bg-[#00FF41] text-black font-bold border-[#00FF41]";
              else if (conf === "medium") bgClass = "bg-[#C1A35F] text-black font-bold border-[#C1A35F]";
              else if (conf === "low") bgClass = "bg-red-500 text-white font-bold border-red-500";
              else bgClass = "bg-[#D4B97C] text-black font-bold border-[#D4B97C]";
            }

            return (
              <button
                key={q.id}
                onClick={() => onSelectQuestion(q.id)}
                className={`aspect-square rounded-sm flex items-center justify-center text-xs font-mono transition cursor-pointer relative group ${bgClass}`}
                title={`Q${q.leetcodeNumber}: ${q.title}`}
              >
                <span>{q.leetcodeNumber}</span>
                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-[#0A0A0A] border border-[#1A1A1A] rounded-sm p-2 text-left shadow-xl hidden group-hover:block z-50 pointer-events-none animate-fade-in text-[10px]">
                  <span className="font-bold text-white block">Q{q.leetcodeNumber} — {q.title}</span>
                  <span className="text-[#888] block mt-0.5">{q.topic}</span>
                  <span className="text-[#C1A35F] block font-mono italic mt-1">Pattern: {q.subtitle}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
