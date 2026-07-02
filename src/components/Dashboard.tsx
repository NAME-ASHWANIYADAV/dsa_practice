import React from "react";
import { 
  Target, 
  Folder, 
  Flame, 
  Clock, 
  Play, 
  Shuffle, 
  Bookmark, 
  Award, 
  CheckCircle2, 
  ChevronRight,
  BookOpen
} from "lucide-react";
import { TOPICS, QUESTIONS } from "../data/cheatsheetData";
import { Question } from "../types";

interface DashboardProps {
  completedIds: Set<string>;
  bookmarkedIds: Set<string>;
  lastViewedQuestionId: string;
  onNavigate: (route: string) => void;
  onSelectQuestion: (questionId: string) => void;
}

export default function Dashboard({ 
  completedIds, 
  bookmarkedIds, 
  lastViewedQuestionId, 
  onNavigate,
  onSelectQuestion 
}: DashboardProps) {
  
  // Calculate metric values
  const totalQuestions = QUESTIONS.length;
  const questionsCoveredCount = completedIds.size;
  
  // Topic calculations
  const topicCompletionMap: Record<string, number> = {};
  TOPICS.forEach(t => { topicCompletionMap[t.id] = 0; });
  
  QUESTIONS.forEach(q => {
    if (completedIds.has(q.id)) {
      topicCompletionMap[q.topicId] = (topicCompletionMap[q.topicId] || 0) + 1;
    }
  });

  const topicsDoneCount = TOPICS.filter(t => {
    const compCount = topicCompletionMap[t.id] || 0;
    return compCount === t.questionCount;
  }).length;

  // Streak estimation (just standard simulated days or loaded from localStorage)
  const streakDays = questionsCoveredCount > 0 ? Math.min(15, Math.ceil(questionsCoveredCount / 2)) : 0;
  
  // Estimated time left (each question takes ~4 minutes average)
  const remainingCount = totalQuestions - questionsCoveredCount;
  const hoursLeft = Math.max(0, parseFloat(((remainingCount * 4) / 60).toFixed(1)));

  // "Continue where you left off" - fallback to popular Striver questions if none was viewed
  const getContinueQuestions = (): Question[] => {
    const questionsList: Question[] = [];
    if (lastViewedQuestionId) {
      const q = QUESTIONS.find(x => x.id === lastViewedQuestionId);
      if (q) questionsList.push(q);
    }
    
    // Add popular questions like Two Sum, Kadane's, LRU Cache, Reverse Linked List if list is small
    const popularIds = ["Q1", "Q4", "Q20", "Q53", "Q104", "Q114"];
    for (const popId of popularIds) {
      if (questionsList.length >= 3) break;
      const q = QUESTIONS.find(x => x.id === popId);
      if (q && !questionsList.some(x => x.id === q.id)) {
        questionsList.push(q);
      }
    }
    return questionsList.slice(0, 3);
  };

  const continueList = getContinueQuestions();

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      {/* Breadcrumb Bar */}
      <div className="flex items-center gap-2 text-[10px] font-mono tracking-wider text-[#666] uppercase no-print">
        <span>Workspace</span>
        <ChevronRight className="w-3 h-3 text-[#555]" />
        <span className="text-[#C1A35F] font-semibold">Dashboard</span>
      </div>

      {/* Hero Header Tagline */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#1A1A1A] pb-6 mb-2">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#C1A35F] mb-1">Institutional Study Portal</span>
          <h1 className="font-serif italic text-3xl text-white">
            Revision <span className="font-light not-italic text-[#C1A35F]">Command Center</span>
          </h1>
          <p className="text-xs text-[#888] mt-1 font-sans">
            Monitor progress across high-frequency DSA paradigms. Optimize pattern-based code retrieval.
          </p>
        </div>
        <div className="text-right flex flex-col md:items-end gap-1">
          <div className="text-[9px] uppercase tracking-wider text-[#555]">System Integrity</div>
          <div className="text-xs text-[#00FF41] flex items-center gap-2 font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00FF41] animate-pulse"></span>
            CONNECTED
          </div>
        </div>
      </div>

      {/* 4 Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Questions covered */}
        <div className="bg-[#121212] border border-[#1A1A1A] hover:border-[#C1A35F]/30 rounded-sm p-5 flex items-center gap-4 transition glow-gold">
          <div className="w-10 h-10 rounded-sm bg-[#C1A35F]/10 border border-[#C1A35F]/20 flex items-center justify-center text-[#C1A35F] shrink-0">
            <Target className="w-5 h-5" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-2xl font-mono font-bold text-white tracking-tight">
              {questionsCoveredCount}/{totalQuestions}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-[#666]">Questions Covered</span>
          </div>
        </div>

        {/* Topics Completed */}
        <div className="bg-[#121212] border border-[#1A1A1A] hover:border-[#C1A35F]/30 rounded-sm p-5 flex items-center gap-4 transition glow-gold">
          <div className="w-10 h-10 rounded-sm bg-[#C1A35F]/10 border border-[#C1A35F]/20 flex items-center justify-center text-[#C1A35F] shrink-0">
            <Folder className="w-5 h-5" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-2xl font-mono font-bold text-white tracking-tight">
              {topicsDoneCount}/{TOPICS.length}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-[#666]">Paradigms Mastered</span>
          </div>
        </div>

        {/* Streak counter */}
        <div className="bg-[#121212] border border-[#1A1A1A] hover:border-[#C1A35F]/30 rounded-sm p-5 flex items-center gap-4 transition">
          <div className="w-10 h-10 rounded-sm bg-[#C1A35F]/10 border border-[#C1A35F]/20 flex items-center justify-center text-[#C1A35F] shrink-0">
            <Flame className="w-5 h-5 animate-pulse" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-2xl font-mono font-bold text-white tracking-tight">
              {streakDays} {streakDays === 1 ? "day" : "days"}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-[#666]">Active Streak</span>
          </div>
        </div>

        {/* Time remaining */}
        <div className="bg-[#121212] border border-[#1A1A1A] hover:border-[#00FF41]/30 rounded-sm p-5 flex items-center gap-4 transition">
          <div className="w-10 h-10 rounded-sm bg-[#00FF41]/10 border border-[#00FF41]/20 flex items-center justify-center text-[#00FF41] shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-2xl font-mono font-bold text-white tracking-tight">
              ~{hoursLeft} {hoursLeft === 1 ? "hr" : "hrs"}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-[#666]">Estimated Time</span>
          </div>
        </div>
      </div>

      {/* Main Grid Double Column */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left column (60%): Continue where you left off */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <h2 className="font-serif italic text-lg text-[#C1A35F] flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[#C1A35F] not-italic" />
            <span>Continue Your Journey</span>
          </h2>

          <div className="flex flex-col gap-3">
            {continueList.map((q) => {
              const isDone = completedIds.has(q.id);
              const isBookmarked = bookmarkedIds.has(q.id);
              return (
                <div 
                  key={q.id}
                  onClick={() => onSelectQuestion(q.id)}
                  className="bg-[#121212] border border-[#1A1A1A] hover:border-[#C1A35F]/40 rounded-sm p-4.5 transition cursor-pointer flex justify-between items-center group shadow-md"
                >
                  <div className="flex flex-col gap-1.5 min-w-0 pr-4">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[9px] font-mono tracking-wider uppercase text-[#C1A35F] bg-[#C1A35F]/10 px-2 py-0.5 rounded-sm font-bold border border-[#C1A35F]/10">
                        {q.topic}
                      </span>
                      <span className="text-[10px] font-mono text-[#666]">
                        #LeetCode {q.leetcodeNumber}
                      </span>
                    </div>
                    <h3 className="font-serif font-medium text-sm text-white group-hover:text-[#C1A35F] transition truncate">
                      {q.title}
                    </h3>
                    <p className="text-xs text-[#888] italic font-serif">
                      {q.subtitle}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="flex items-center gap-1.5 text-xs">
                      {isBookmarked && (
                        <span className="bg-[#C1A35F]/10 text-[#C1A35F] border border-[#C1A35F]/20 text-[9px] px-1.5 py-0.5 rounded-sm font-mono font-bold uppercase tracking-wider">WEAK</span>
                      )}
                      {isDone ? (
                        <span className="bg-[#00FF41]/10 text-[#00FF41] border border-[#00FF41]/20 text-[9px] px-1.5 py-0.5 rounded-sm font-mono font-bold tracking-wider">DONE</span>
                      ) : (
                        <span className="bg-[#1A1A1A] text-[#555] border border-[#222] text-[9px] px-1.5 py-0.5 rounded-sm font-mono font-bold tracking-wider">PENDING</span>
                      )}
                    </div>
                    <ChevronRight className="w-5 h-5 text-[#555] group-hover:text-white group-hover:translate-x-1 transition" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right column (40%): Topic progress */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <h2 className="font-serif italic text-lg text-[#C1A35F] flex items-center gap-2">
            <Award className="w-4 h-4 text-[#C1A35F] not-italic" />
            <span>Paradigm Allocations</span>
          </h2>

          <div className="bg-[#121212] border border-[#1A1A1A] rounded-sm p-5 flex flex-col gap-3.5 max-h-[345px] overflow-y-auto">
            {TOPICS.map((topic) => {
              const compCount = topicCompletionMap[topic.id] || 0;
              const percent = Math.round((compCount / topic.questionCount) * 100);
              return (
                <div key={topic.id} className="flex flex-col gap-1.5">
                  <div className="flex justify-between text-xs font-semibold text-[#888]">
                    <span 
                      onClick={() => onNavigate(`/workspace/topic/${topic.id}`)}
                      className="hover:text-white cursor-pointer truncate pr-2 font-serif italic"
                    >
                      {topic.name}
                    </span>
                    <span className="font-mono text-[9px] text-[#666]">{percent}% ({compCount}/{topic.questionCount})</span>
                  </div>
                  <div className="w-full h-1 bg-[#0A0A0A] rounded-sm overflow-hidden border border-[#1A1A1A]">
                    <div 
                      className={`h-full rounded-sm transition-all duration-500 ${percent === 100 ? "bg-[#00FF41]" : "bg-[#C1A35F]"}`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Quick Start Widget */}
      <div className="bg-[#121212] border border-[#1A1A1A] rounded-sm p-6 flex flex-col gap-4 mt-2">
        <h3 className="font-serif text-[10px] text-[#C1A35F] tracking-[0.25em] uppercase font-mono border-b border-[#1A1A1A] pb-2">
          REALLOCATE FOCUS / QUICK RUNWAYS
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={() => onNavigate("/workspace/topic/arrays_matrix")}
            className="flex flex-col gap-1.5 p-4 rounded-sm bg-[#0A0A0A] border border-[#1A1A1A] hover:border-[#C1A35F]/40 text-left transition group cursor-pointer"
          >
            <div className="flex items-center gap-2 font-serif italic font-medium text-sm text-white group-hover:text-[#C1A35F] transition">
              <Play className="w-4 h-4 text-[#00FF41]" />
              <span>Base Level Core (Arrays)</span>
            </div>
            <p className="text-xs text-[#666] font-sans">
              Deploy study hours to primitive arrays & vectors warming paradigms.
            </p>
          </button>

          <button
            onClick={() => onNavigate("/workspace/random")}
            className="flex flex-col gap-1.5 p-4 rounded-sm bg-[#0A0A0A] border border-[#1A1A1A] hover:border-[#C1A35F]/40 text-left transition group cursor-pointer"
          >
            <div className="flex items-center gap-2 font-serif italic font-medium text-sm text-white group-hover:text-[#C1A35F] transition">
              <Shuffle className="w-4 h-4 text-[#C1A35F]" />
              <span>Surprise Portfolio Audit</span>
            </div>
            <p className="text-xs text-[#666] font-sans">
              Engage blind-sample testing to audit actual retrieval latency.
            </p>
          </button>

          <button
            onClick={() => onNavigate("/workspace/bookmarks")}
            className="flex flex-col gap-1.5 p-4 rounded-sm bg-[#0A0A0A] border border-[#1A1A1A] hover:border-[#C1A35F]/40 text-left transition group cursor-pointer"
          >
            <div className="flex items-center gap-2 font-serif italic font-medium text-sm text-white group-hover:text-[#C1A35F] transition">
              <Bookmark className="w-4 h-4 text-[#C1A35F]" />
              <span>Muted Liquidity (Weak Spots)</span>
            </div>
            <p className="text-xs text-[#666] font-sans">
              Isolate high-friction models that failed initial retrieval checks.
            </p>
          </button>
        </div>
      </div>
    </div>
  );
}
