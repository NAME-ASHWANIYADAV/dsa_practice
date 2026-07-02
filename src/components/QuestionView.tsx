import React, { useState } from "react";
import { 
  ChevronRight, 
  ChevronLeft, 
  Bookmark, 
  CheckCircle2, 
  ArrowLeft, 
  ArrowRight,
  ChevronDown,
  ChevronUp,
  BrainCircuit,
  MessageSquare,
  AlertOctagon,
  Network,
  Cpu
} from "lucide-react";
import { Question } from "../types";
import { QUESTIONS } from "../data/cheatsheetData";

interface QuestionViewProps {
  questionId: string;
  completedIds: Set<string>;
  bookmarkedIds: Set<string>;
  confidenceMap: Record<string, "low" | "medium" | "high">;
  onSelectQuestion: (questionId: string) => void;
  onToggleComplete: (questionId: string) => void;
  onToggleBookmark: (questionId: string) => void;
  onSetConfidence: (questionId: string, level: "low" | "medium" | "high") => void;
  onNavigateTopic: (topicId: string) => void;
}

export default function QuestionView({
  questionId,
  completedIds,
  bookmarkedIds,
  confidenceMap,
  onSelectQuestion,
  onToggleComplete,
  onToggleBookmark,
  onSetConfidence,
  onNavigateTopic
}: QuestionViewProps) {
  
  const question = QUESTIONS.find(q => q.id === questionId) || QUESTIONS[0];
  const isDone = completedIds.has(question.id);
  const isBookmarked = bookmarkedIds.has(question.id);
  const confidence = confidenceMap[question.id] || null;

  // Track expanded/collapsed states of sections
  const [expandedSections, setExpandedSections] = useState<Record<number, boolean>>({
    1: true,
    2: true,
    3: true,
    4: true,
    5: true,
    6: true,
    7: true,
    8: true,
  });

  const toggleSection = (id: number) => {
    setExpandedSections(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // Find index in QUESTIONS list to handle Previous & Next navigation
  const qIndex = QUESTIONS.findIndex(q => q.id === questionId);
  const hasPrev = qIndex > 0;
  const hasNext = qIndex < QUESTIONS.length - 1;

  const navigatePrev = () => {
    if (hasPrev) onSelectQuestion(QUESTIONS[qIndex - 1].id);
  };

  const navigateNext = () => {
    if (hasNext) onSelectQuestion(QUESTIONS[qIndex + 1].id);
  };

  // Sections definitions
  const sectionsList = [
    {
      id: 1,
      title: "1. Question Recognition",
      border: "border-l-[#C1A35F]",
      bg: "bg-[#C1A35F]/5",
      text: question.sections.recognition,
      emoji: "🎯"
    },
    {
      id: 2,
      title: "2. Brain Flow Thinking Map",
      border: "border-l-white",
      bg: "bg-white/5",
      text: question.sections.brainFlow,
      emoji: "🧠"
    },
    {
      id: 3,
      title: "3. Core Logic (Intuition & Hinglish)",
      border: "border-l-[#00FF41]",
      bg: "bg-[#00FF41]/5",
      text: question.sections.coreLogic,
      emoji: "💡"
    },
    {
      id: 4,
      title: "4. Memory Trick Vault",
      border: "border-l-[#D4B97C]",
      bg: "bg-[#D4B97C]/5",
      text: question.sections.memoryTrick,
      emoji: "🔮"
    },
    {
      id: 5,
      title: "5. How to explain to Interviewer",
      border: "border-l-[#C1A35F]",
      bg: "bg-[#C1A35F]/5",
      text: question.sections.interviewExplanation,
      emoji: "🎤"
    },
    {
      id: 6,
      title: "6. Edge Cases",
      border: "border-l-red-500",
      bg: "bg-red-500/5",
      bullets: question.sections.edgeCases,
      emoji: "⚠️"
    },
    {
      id: 7,
      title: "7. Similar Patterns & Connected Questions",
      border: "border-l-[#C1A35F]",
      bg: "bg-[#C1A35F]/5",
      links: question.sections.similarPatterns,
      emoji: "🔗"
    },
    {
      id: 8,
      title: "8. Complexity Analysis",
      border: "border-l-[#D4B97C]",
      bg: "bg-[#D4B97C]/5",
      complexity: question.sections.complexity,
      emoji: "📊"
    }
  ];

  return (
    <div className="flex flex-col gap-6 animate-fade-in relative">
      
      {/* Scroll Progress Indicator Bar */}
      <div className="fixed top-16 left-60 right-0 h-1 bg-[#0A0A0A] z-40 no-print">
        <div className="h-full bg-[#C1A35F]" style={{ width: `${Math.round(((qIndex + 1) / QUESTIONS.length) * 100)}%` }} />
      </div>

      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-[10px] font-mono tracking-wider text-[#666] uppercase mt-2">
        <span onClick={() => onNavigateTopic(question.topicId)} className="hover:text-white cursor-pointer">
          {question.topic}
        </span>
        <ChevronRight className="w-3 h-3 text-[#555]" />
        <span className="text-[#C1A35F] font-semibold">Q{question.leetcodeNumber} — {question.title}</span>
      </div>

      {/* Hero Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#1A1A1A] pb-6">
        <div>
          <span className="text-[10px] font-mono text-[#C1A35F] font-semibold tracking-[0.2em] uppercase">
            {question.topic}
          </span>
          <h1 className="font-serif italic text-3xl text-white mt-1">
            Q{question.leetcodeNumber} — {question.title}
          </h1>
          <p className="text-xs text-[#888] mt-1 font-sans">
            Pattern Taxonomy: <span className="text-[#C1A35F] font-serif italic">{question.subtitle}</span>
          </p>
        </div>

        {/* Action controls */}
        <div className="flex flex-wrap items-center gap-3 no-print">
          {/* Bookmark */}
          <button
            onClick={() => onToggleBookmark(question.id)}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-sm border text-[11px] uppercase tracking-wide font-mono transition cursor-pointer ${
              isBookmarked 
                ? "bg-[#C1A35F]/10 border-[#C1A35F]/30 text-[#C1A35F]" 
                : "border-[#1A1A1A] bg-[#121212] text-[#888] hover:text-white hover:border-[#C1A35F]/20"
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span>{isBookmarked ? "Weak Spot Saved" : "Save Weak Spot"}</span>
          </button>

          {/* Mark Done */}
          <button
            onClick={() => onToggleComplete(question.id)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-sm border text-[11px] uppercase tracking-wide font-mono font-bold transition cursor-pointer ${
              isDone 
                ? "bg-[#00FF41]/10 border-[#00FF41]/30 text-[#00FF41]" 
                : "border-[#1A1A1A] bg-[#121212] text-[#888] hover:text-white hover:border-[#00FF41]/20"
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{isDone ? "Revised Ok" : "Mark Revised"}</span>
          </button>
        </div>
      </div>

      {/* Confidence rating & Next-Prev Navigation controls row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#121212] border border-[#1A1A1A] p-4 rounded-sm no-print">
        {/* Confidence rating */}
        <div className="flex items-center gap-2.5">
          <span className="text-[10px] uppercase tracking-wider font-mono text-[#666]">Confidence:</span>
          <div className="flex items-center gap-1.5">
            {[
              { id: "low", label: "😟 Low", css: "hover:bg-red-500/10 hover:border-red-500/30", active: "bg-red-500/20 border-red-500/40 text-red-500 font-bold" },
              { id: "medium", label: "😐 Medium", css: "hover:bg-[#C1A35F]/10 hover:border-[#C1A35F]/30", active: "bg-[#C1A35F]/20 border-[#C1A35F]/40 text-[#C1A35F] font-bold" },
              { id: "high", label: "😊 High", css: "hover:bg-[#00FF41]/10 hover:border-[#00FF41]/30", active: "bg-[#00FF41]/20 border-[#00FF41]/40 text-[#00FF41] font-bold" }
            ].map((conf) => (
              <button
                key={conf.id}
                onClick={() => onSetConfidence(question.id, conf.id as any)}
                className={`px-3 py-1.5 rounded-sm border text-xs transition cursor-pointer ${
                  confidence === conf.id ? conf.active : `bg-[#0A0A0A] border-[#1A1A1A] text-[#888] ${conf.css}`
                }`}
              >
                {conf.label}
              </button>
            ))}
          </div>
        </div>

        {/* Sequential Navigation */}
        <div className="flex items-center gap-3.5">
          <button
            onClick={navigatePrev}
            disabled={!hasPrev}
            className="flex items-center gap-1.5 text-xs text-[#888] hover:text-white disabled:opacity-20 disabled:pointer-events-none transition bg-[#0A0A0A] border border-[#1A1A1A] px-3 py-1.5 rounded-sm cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="font-mono tracking-wider text-[10px] uppercase">Prev</span>
          </button>
          <span className="text-xs font-mono text-[#666]">
            {qIndex + 1} / {QUESTIONS.length}
          </span>
          <button
            onClick={navigateNext}
            disabled={!hasNext}
            className="flex items-center gap-1.5 text-xs text-[#888] hover:text-white disabled:opacity-20 disabled:pointer-events-none transition bg-[#0A0A0A] border border-[#1A1A1A] px-3 py-1.5 rounded-sm cursor-pointer"
          >
            <span className="font-mono tracking-wider text-[10px] uppercase">Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 8 Sections List Renderer */}
      <div className="flex flex-col gap-4">
        {sectionsList.map((sec) => {
          const isExpanded = expandedSections[sec.id];
          return (
            <div 
              key={sec.id}
              className={`bg-[#121212] border border-[#1A1A1A] rounded-sm overflow-hidden transition-all duration-300 print-card ${
                isExpanded ? "shadow-lg" : ""
              }`}
            >
              {/* Section Header Toggle */}
              <div 
                onClick={() => toggleSection(sec.id)}
                className={`flex items-center justify-between px-5 py-4 cursor-pointer hover:bg-[#1A1A1A]/40 transition border-l-4 ${sec.border} no-print`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-base shrink-0">{sec.emoji}</span>
                  <span className="font-serif italic font-medium text-sm md:text-base text-white">
                    {sec.title}
                  </span>
                </div>
                <button className="text-[#666] hover:text-white">
                  {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>

              {/* Printable Header */}
              <div className="hidden print:block px-5 py-2 border-b border-[#ddd]">
                <h3 className="font-bold text-sm">{sec.title}</h3>
              </div>

              {/* Section Body */}
              {isExpanded && (
                <div className="px-5 pb-5 pt-3 border-l-4 border-l-transparent text-sm text-[#D1D1D1] font-sans leading-relaxed whitespace-pre-line border-t border-[#1A1A1A]/50">
                  {/* Handle normal string content */}
                  {sec.text && (
                    <p className="text-[#D1D1D1] leading-relaxed font-serif text-[15px]">
                      {sec.text}
                    </p>
                  )}

                  {/* Handle bullets (Edge Cases) */}
                  {sec.bullets && (
                    <ul className="flex flex-col gap-2.5">
                      {sec.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="flex gap-2 items-start text-xs font-serif italic text-red-200">
                          <AlertOctagon className="w-4.5 h-4.5 text-red-500 shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Handle similar links (Similar patterns) */}
                  {sec.links && (
                    <div className="flex flex-col gap-3">
                      {sec.links.length === 0 ? (
                        <span className="text-[11px] text-[#666] italic font-mono uppercase tracking-wider">No directly connected questions listed. Use the Pattern Map or AI Finder lab for exhaustive graph links!</span>
                      ) : (
                        sec.links.map((link, lIdx) => {
                          const linkedQ = QUESTIONS.find(q => q.id === link.questionId);
                          return (
                            <div 
                              key={lIdx} 
                              onClick={() => onSelectQuestion(link.questionId)}
                              className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 rounded-sm bg-[#0A0A0A] border border-[#1A1A1A] hover:border-[#C1A35F]/40 cursor-pointer group transition"
                            >
                              <div className="flex flex-col">
                                <span className="font-serif italic font-semibold text-xs text-[#C1A35F] group-hover:underline">
                                  {linkedQ ? `Q${linkedQ.leetcodeNumber} — ${linkedQ.title}` : link.questionId}
                                </span>
                                <span className="text-[11px] text-[#888] font-sans mt-0.5">
                                  {link.description}
                                </span>
                              </div>
                              <ChevronRight className="w-4 h-4 text-[#555] group-hover:text-white group-hover:translate-x-1 transition shrink-0 mt-1 sm:mt-0" />
                            </div>
                          );
                        })
                      )}
                    </div>
                  )}

                  {/* Handle Complexity block */}
                  {sec.complexity && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 rounded-sm bg-[#0A0A0A] border border-[#1A1A1A] flex flex-col gap-1 shadow-inner">
                        <span className="text-[10px] font-mono text-[#C1A35F] uppercase font-bold tracking-wider">TIME COMPLEXITY</span>
                        <span className="text-2xl font-mono font-bold text-white">{sec.complexity.time}</span>
                      </div>
                      <div className="p-4 rounded-sm bg-[#0A0A0A] border border-[#1A1A1A] flex flex-col gap-1 shadow-inner">
                        <span className="text-[10px] font-mono text-[#C1A35F] uppercase font-bold tracking-wider">AUXILIARY SPACE</span>
                        <span className="text-2xl font-mono font-bold text-white">{sec.complexity.space}</span>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Keyboard Shortcuts Notice */}
      <div className="text-center text-xs text-[#666] font-mono border border-[#1A1A1A] p-3 rounded-sm bg-[#121212] mt-2 no-print uppercase tracking-wider">
        💡 <span className="text-[#C1A35F] font-semibold">Shortcuts:</span> Use <kbd className="bg-[#1A1A1A] px-1.5 py-0.5 rounded text-white font-mono border border-[#222]">←</kbd> / <kbd className="bg-[#1A1A1A] px-1.5 py-0.5 rounded text-white font-mono border border-[#222]">→</kbd> to step, <kbd className="bg-[#1A1A1A] px-1.5 py-0.5 rounded text-white font-mono border border-[#222]">B</kbd> to toggle bookmark, <kbd className="bg-[#1A1A1A] px-1.5 py-0.5 rounded text-white font-mono border border-[#222]">D</kbd> to complete.
      </div>

    </div>
  );
}
