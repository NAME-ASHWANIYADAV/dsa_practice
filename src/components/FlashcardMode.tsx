import React, { useState, useMemo } from "react";
import { 
  ChevronRight, 
  Flame, 
  HelpCircle, 
  Award, 
  RefreshCw, 
  CheckCircle2, 
  X, 
  Rotate3d,
  ChevronLeft
} from "lucide-react";
import { QUESTIONS } from "../data/cheatsheetData";

interface FlashcardModeProps {
  confidenceMap: Record<string, "low" | "medium" | "high">;
  onSetConfidence: (questionId: string, level: "low" | "medium" | "high") => void;
  onNavigate: (route: string) => void;
}

export default function FlashcardMode({
  confidenceMap,
  onSetConfidence,
  onNavigate
}: FlashcardModeProps) {
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [selectedTopicFilter, setSelectedTopicFilter] = useState("all");

  // Select 15 high-impact questions across different topics for flashcard reviews
  const flashcardQuestions = useMemo(() => {
    const subsetIds = ["Q1", "Q4", "Q11", "Q18", "Q20", "Q30", "Q31", "Q40", "Q41", "Q47", "Q48", "Q49", "Q53", "Q104", "Q114"];
    let subset = QUESTIONS.filter(q => subsetIds.includes(q.id));
    
    if (selectedTopicFilter !== "all") {
      subset = subset.filter(q => q.topicId === selectedTopicFilter);
    }
    return subset;
  }, [selectedTopicFilter]);

  const currentQ = flashcardQuestions[currentIndex] || null;

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      if (currentIndex < flashcardQuestions.length - 1) {
        setCurrentIndex(prev => prev + 1);
      } else {
        setCurrentIndex(0); // Loop back
      }
    }, 150);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setTimeout(() => {
      if (currentIndex > 0) {
        setCurrentIndex(prev => prev - 1);
      } else {
        setCurrentIndex(flashcardQuestions.length - 1);
      }
    }, 150);
  };

  const handleRate = (level: "low" | "medium" | "high") => {
    if (currentQ) {
      onSetConfidence(currentQ.id, level);
    }
    handleNext();
  };

  // List unique topics in flashcard subset for filtering
  const topicsInSubset = useMemo(() => {
    const list = new Set<string>();
    const subsetIds = ["Q1", "Q4", "Q11", "Q18", "Q20", "Q30", "Q31", "Q40", "Q41", "Q47", "Q48", "Q49", "Q53", "Q104", "Q114"];
    QUESTIONS.filter(q => subsetIds.includes(q.id)).forEach(q => list.add(q.topicId));
    return Array.from(list);
  }, []);

  return (
    <div className="flex flex-col gap-6 animate-fade-in items-center max-w-2xl mx-auto">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-[10px] font-mono tracking-wider text-[#666] uppercase self-start w-full">
        <span>Workspace</span>
        <ChevronRight className="w-3 h-3 text-[#555]" />
        <span className="text-[#C1A35F] font-semibold">Flashcards</span>
      </div>

      {/* Hero Header */}
      <div className="border-b border-[#1A1A1A] pb-5 self-start w-full">
        <span className="text-[10px] uppercase tracking-[0.3em] text-[#C1A35F] mb-1">Active Recall Arena</span>
        <h1 className="font-serif italic text-3xl text-white flex items-center gap-3">
          <Flame className="w-6 h-6 text-[#C1A35F] not-italic animate-pulse" />
          <span>Pattern Recall Flashcards</span>
        </h1>
        <p className="text-xs text-[#888] mt-1 font-sans">
          Test your active pattern recall. Try to guess the recognition rule and memory trick before flipping the card!
        </p>
      </div>

      {/* Topic Filter for flashcards */}
      <div className="flex items-center gap-2 overflow-x-auto self-start py-1 w-full border-b border-[#1A1A1A]/50 pb-3">
        <span className="text-[10px] text-[#666] font-mono uppercase tracking-wider whitespace-nowrap">Review Topic:</span>
        <button
          onClick={() => { setSelectedTopicFilter("all"); setCurrentIndex(0); setIsFlipped(false); }}
          className={`px-3 py-1 rounded-sm text-xs transition whitespace-nowrap cursor-pointer ${
            selectedTopicFilter === "all" ? "bg-[#C1A35F] text-black font-semibold" : "bg-[#121212] border border-[#1A1A1A] text-[#888] hover:text-white"
          }`}
        >
          All Topics
        </button>
        {topicsInSubset.map(topicId => (
          <button
            key={topicId}
            onClick={() => { setSelectedTopicFilter(topicId); setCurrentIndex(0); setIsFlipped(false); }}
            className={`px-3 py-1 rounded-sm text-xs transition whitespace-nowrap cursor-pointer ${
              selectedTopicFilter === topicId ? "bg-[#C1A35F] text-black font-semibold" : "bg-[#121212] border border-[#1A1A1A] text-[#888] hover:text-white"
            }`}
          >
            {topicId.replace("_", " ")}
          </button>
        ))}
      </div>

      {/* Card Arena */}
      {currentQ ? (
        <div className="w-full flex flex-col gap-5 items-center">
          
          {/* Card Meta Indicator */}
          <div className="flex items-center justify-between w-full text-[10px] font-mono text-[#666] uppercase tracking-wider">
            <span>CARD {currentIndex + 1} OF {flashcardQuestions.length}</span>
            <span className="flex items-center gap-1.5 text-[#C1A35F]">
              <Award className="w-4 h-4 text-[#C1A35F]" />
              <span>Recall Drills Active</span>
            </span>
          </div>

          {/* Actual Flip Card Component */}
          <div 
            onClick={() => setIsFlipped(!isFlipped)}
            className="w-full min-h-[340px] bg-[#121212] border border-[#1A1A1A] hover:border-[#C1A35F]/40 rounded-sm p-6.5 cursor-pointer flex flex-col justify-between transition-all duration-300 relative group select-none shadow-xl"
          >
            {/* Front of the Card */}
            {!isFlipped ? (
              <div className="flex flex-col justify-between h-full gap-5 animate-fade-in w-full">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-mono text-[#00FF41] bg-[#00FF41]/10 px-2 py-0.5 rounded-sm font-bold uppercase tracking-wider">
                      {currentQ.topic}
                    </span>
                    <span className="text-[10px] font-mono text-[#666]">#LC {currentQ.leetcodeNumber}</span>
                  </div>

                  <h2 className="font-serif italic text-2xl text-white mt-3 group-hover:text-[#C1A35F] transition">
                    {currentQ.title}
                  </h2>
                  <p className="text-xs text-[#888] font-mono italic mt-1">
                    Pattern: {currentQ.subtitle}
                  </p>
                </div>

                <div className="bg-[#0A0A0A] p-5 rounded-sm border border-[#1A1A1A] flex flex-col gap-2 shadow-inner text-center">
                  <span className="text-[9px] font-mono text-[#C1A35F] font-bold uppercase tracking-wider">RECALL TRIGGER QUESTION:</span>
                  <p className="text-xs sm:text-sm text-[#888] font-sans">
                    "When you read this problem in an interview, what visual keywords triggers this exact thinking flow, and how do you explain the optimal logic?"
                  </p>
                </div>

                <div className="flex items-center justify-center gap-2 text-[10px] text-[#666] font-mono pt-2 border-t border-[#1A1A1A]">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin-slow text-[#C1A35F]" />
                  <span>Tap anywhere to reveal pattern answer</span>
                </div>
              </div>
            ) : (
              /* Back of the Card */
              <div className="flex flex-col justify-between h-full gap-5 animate-fade-in w-full">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-mono text-[#C1A35F] bg-[#C1A35F]/10 px-2 py-0.5 rounded-sm font-bold uppercase tracking-wider">
                      REVEALED ANSWER
                    </span>
                    <span className="text-[10px] font-mono text-[#666]">#LC {currentQ.leetcodeNumber}</span>
                  </div>

                  <h2 className="font-serif italic text-lg text-[#00FF41] mt-3">
                    Pattern: {currentQ.subtitle}
                  </h2>
                </div>

                <div className="flex flex-col gap-3.5 max-h-[220px] overflow-y-auto pr-2">
                  <div className="p-3 bg-[#0A0A0A] rounded-sm border border-[#1A1A1A] flex flex-col gap-1">
                    <span className="text-[9px] font-mono text-[#C1A35F] font-bold uppercase tracking-wider">1. RECOGNITION WORDING:</span>
                    <p className="text-xs text-[#888] leading-relaxed font-sans">{currentQ.sections.recognition}</p>
                  </div>
                  <div className="p-3 bg-[#0A0A0A] rounded-sm border border-[#1A1A1A] flex flex-col gap-1">
                    <span className="text-[9px] font-mono text-[#00FF41] font-bold uppercase tracking-wider">2. CORE INTUITION (HINGLISH):</span>
                    <p className="text-xs text-[#888] leading-relaxed font-sans">{currentQ.sections.coreLogic}</p>
                  </div>
                  <div className="p-3 bg-[#0A0A0A] rounded-sm border border-[#1A1A1A] flex flex-col gap-1">
                    <span className="text-[9px] font-mono text-pink-400 font-bold uppercase tracking-wider">3. MEMORY TRICK KEY:</span>
                    <p className="text-xs text-[#888] leading-relaxed font-sans">{currentQ.sections.memoryTrick}</p>
                  </div>
                </div>

                <div className="text-center text-[10px] text-[#666] font-mono pt-2 border-t border-[#1A1A1A]">
                  <span>Tap anywhere to flip back to question</span>
                </div>
              </div>
            )}
          </div>

          {/* Sequential Navigation & Rating controllers */}
          <div className="flex flex-col gap-4 w-full">
            {isFlipped && (
              <div className="flex flex-col gap-2 items-center bg-[#121212]/50 border border-[#1A1A1A] p-4.5 rounded-sm animate-fade-in w-full shadow">
                <span className="text-[10px] font-mono text-[#666] uppercase tracking-wider">How well did you recall this pattern?</span>
                <div className="grid grid-cols-3 gap-3 w-full mt-1">
                  <button 
                    onClick={() => handleRate("low")}
                    className="py-2.5 rounded-sm bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/20 text-[11px] font-mono uppercase tracking-wider font-bold transition cursor-pointer"
                  >
                    😟 Forgot It
                  </button>
                  <button 
                    onClick={() => handleRate("medium")}
                    className="py-2.5 rounded-sm bg-[#C1A35F]/10 hover:bg-[#C1A35F]/20 text-[#C1A35F] border border-[#C1A35F]/20 text-[11px] font-mono uppercase tracking-wider font-bold transition cursor-pointer"
                  >
                    😐 Struggled
                  </button>
                  <button 
                    onClick={() => handleRate("high")}
                    className="py-2.5 rounded-sm bg-[#00FF41]/10 hover:bg-[#00FF41]/20 text-[#00FF41] border border-[#00FF41]/20 text-[11px] font-mono uppercase tracking-wider font-bold transition cursor-pointer"
                  >
                    😊 Perfect Recall!
                  </button>
                </div>
              </div>
            )}

            {/* Navigation buttons */}
            <div className="flex items-center justify-between w-full font-mono mt-1">
              <button
                onClick={handlePrev}
                className="flex items-center gap-1.5 text-xs text-[#888] hover:text-white bg-[#121212] border border-[#1A1A1A] px-4 py-2 rounded-sm cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Prev Card</span>
              </button>

              <button
                onClick={handleNext}
                className="flex items-center gap-1.5 text-xs text-[#888] hover:text-white bg-[#121212] border border-[#1A1A1A] px-4 py-2 rounded-sm cursor-pointer"
              >
                <span>Next Card</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      ) : (
        <div className="p-16 text-center border border-[#1A1A1A] rounded-sm bg-[#121212]/20 flex flex-col items-center justify-center gap-2">
          <HelpCircle className="w-10 h-10 text-[#666]" />
          <span className="text-xs font-mono uppercase tracking-wider text-[#666]">No cards match active topic filter</span>
        </div>
      )}

    </div>
  );
}
