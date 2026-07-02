import React, { useState } from "react";
import { 
  Sparkles, 
  ChevronRight, 
  BrainCircuit, 
  MessageSquare, 
  Cpu, 
  Share2, 
  Loader2, 
  AlertTriangle,
  Send,
  HelpCircle,
  Copy,
  Check
} from "lucide-react";
import { QUESTIONS } from "../data/cheatsheetData";

export default function ToolsLab() {
  const [activeTab, setActiveTab] = useState<"predictor" | "interviewer" | "analyzer" | "finder">("predictor");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Form states
  const [problemText, setProblemText] = useState("");
  
  const [selectedQuestionTitle, setSelectedQuestionTitle] = useState(QUESTIONS[0]?.title || "");
  const [userExplanation, setUserExplanation] = useState("");
  
  const [codeSnippet, setCodeSnippet] = useState("def twoSum(nums, target):\n    prevMap = {}\n    for i, n in enumerate(nums):\n        diff = target - n\n        if diff in prevMap:\n            return [prevMap[diff], i]\n        prevMap[n] = i\n    return []");
  
  const [targetQuestionName, setTargetQuestionName] = useState(QUESTIONS[0]?.title || "");

  // Results states
  const [predictorResult, setPredictorResult] = useState<any>(null);
  const [mockResult, setMockResult] = useState<any>(null);
  const [analyzerResult, setAnalyzerResult] = useState<any>(null);
  const [finderResult, setFinderResult] = useState<any>(null);

  // Helper copy to clipboard
  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Submit handlers
  const runPredictor = async () => {
    if (!problemText.trim()) return;
    setLoading(true);
    setError(null);
    setPredictorResult(null);
    try {
      const res = await fetch("/api/tools/pattern-predictor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ problemStatement: problemText })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to predict pattern");
      setPredictorResult(data);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  const runMockInterviewer = async () => {
    if (!userExplanation.trim()) return;
    setLoading(true);
    setError(null);
    setMockResult(null);
    try {
      const res = await fetch("/api/tools/mock-interviewer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          questionTitle: selectedQuestionTitle, 
          userExplanation: userExplanation 
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to evaluate explanation");
      setMockResult(data);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  const runAnalyzer = async () => {
    if (!codeSnippet.trim()) return;
    setLoading(true);
    setError(null);
    setAnalyzerResult(null);
    try {
      const res = await fetch("/api/tools/complexity-analyzer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: codeSnippet })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to analyze complexity");
      setAnalyzerResult(data);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  const runFinder = async () => {
    if (!targetQuestionName.trim()) return;
    setLoading(true);
    setError(null);
    setFinderResult(null);
    try {
      const res = await fetch("/api/tools/similar-finder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questionName: targetQuestionName })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to find similar questions");
      setFinderResult(data);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-[10px] font-mono tracking-wider text-[#666] uppercase">
        <span>Workspace</span>
        <ChevronRight className="w-3 h-3 text-[#555]" />
        <span className="text-[#C1A35F] font-semibold">AI Revision Lab</span>
      </div>

      {/* Header title */}
      <div className="border-b border-[#1A1A1A] pb-6">
        <span className="text-[10px] uppercase tracking-[0.3em] text-[#C1A35F] mb-1">Co-Pilot Workbench</span>
        <h1 className="font-serif italic text-3xl text-white flex items-center gap-3">
          <Sparkles className="w-6 h-6 text-[#C1A35F] not-italic animate-pulse" />
          <span>Gemini AI Revision Lab</span>
        </h1>
        <p className="text-xs text-[#888] mt-1 font-sans">
          Your active study playground! Predict patterns, evaluate explanations with mock criteria, analyze custom complexity, and search connections.
        </p>
      </div>

      {/* Error / API key missing banner */}
      {error && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-sm flex items-start gap-3.5 animate-fade-in">
          <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-red-500" />
          <div className="flex flex-col gap-1 text-xs sm:text-sm">
            <span className="font-bold font-mono tracking-wider text-[11px] uppercase text-red-500">Execution Failed</span>
            <p className="leading-relaxed font-sans text-xs">{error}</p>
            {error.includes("GEMINI_API_KEY") && (
              <span className="text-[10px] text-red-300 font-mono mt-1">
                👉 Please add your key under standard Settings &gt; Secrets in the top panel of AI Studio.
              </span>
            )}
          </div>
        </div>
      )}

      {/* Navigation Sub-Tabs */}
      <div className="flex border-b border-[#1A1A1A] overflow-x-auto gap-2">
        {[
          { id: "predictor", label: "🔮 Pattern Predictor", desc: "Identify class structures" },
          { id: "interviewer", label: "🎤 Mock Interviewer", desc: "Grade explanation logic" },
          { id: "analyzer", label: "💻 Complexity Assessor", desc: "Scan Big-O speeds" },
          { id: "finder", label: "🔗 Similar Relator", desc: "Map sister questions" }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id as any);
              setError(null);
            }}
            className={`px-4.5 py-3 border-b-2 text-xs md:text-sm font-medium transition whitespace-nowrap cursor-pointer flex flex-col items-center sm:items-start ${
              activeTab === tab.id 
                ? "border-[#C1A35F] text-[#C1A35F]" 
                : "border-transparent text-[#666] hover:text-white"
            }`}
          >
            <span className="font-serif italic font-medium">{tab.label}</span>
            <span className="text-[9px] text-[#666] font-mono uppercase tracking-wider mt-0.5 hidden sm:block">{tab.desc}</span>
          </button>
        ))}
      </div>

      {/* Core Tabs Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Form controls (6 cols) */}
        <div className="lg:col-span-6 bg-[#121212] border border-[#1A1A1A] rounded-sm p-5 flex flex-col gap-4 shadow-md">
          
          {/* 1. Predictor form */}
          {activeTab === "predictor" && (
            <div className="flex flex-col gap-3">
              <h3 className="font-serif text-white font-medium text-sm">
                Paste Problem Statement
              </h3>
              <p className="text-xs text-[#888]">
                Paste any problem statement from LeetCode or HackerRank. Gemini will identify the underlying pattern, provide intuition, and give O(N) complexity constraints.
              </p>
              <textarea
                value={problemText}
                onChange={(e) => setProblemText(e.target.value)}
                placeholder="Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target..."
                rows={6}
                className="w-full bg-[#0A0A0A] border border-[#1A1A1A] focus:border-[#C1A35F] rounded-sm p-3 text-xs md:text-sm text-white focus:outline-none focus:ring-1 focus:ring-[#C1A35F]/20 font-mono leading-relaxed"
              />
              <button
                onClick={runPredictor}
                disabled={loading || !problemText.trim()}
                className="w-full py-2.5 rounded-sm bg-[#C1A35F] text-black font-bold text-xs uppercase tracking-wider hover:bg-[#D4B97C] disabled:opacity-30 disabled:pointer-events-none transition flex items-center justify-center gap-2 cursor-pointer shadow"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <BrainCircuit className="w-4 h-4" />}
                <span>Predict Revision Pattern</span>
              </button>
            </div>
          )}

          {/* 2. Interviewer form */}
          {activeTab === "interviewer" && (
            <div className="flex flex-col gap-3">
              <h3 className="font-serif text-white font-medium text-sm">
                Mock Logic Evaluator
              </h3>
              <p className="text-xs text-[#888]">
                Select a Striver question and write out how you would explain your optimal approach to an interviewer. Gemini will evaluate you on real scoring models.
              </p>
              
              <div className="flex flex-col gap-1">
                <label className="text-[9px] font-mono text-[#666] uppercase font-bold tracking-wider">Target Question:</label>
                <select
                  value={selectedQuestionTitle}
                  onChange={(e) => setSelectedQuestionTitle(e.target.value)}
                  className="bg-[#0A0A0A] border border-[#1A1A1A] rounded-sm p-2 text-xs text-white focus:outline-none focus:border-[#C1A35F] cursor-pointer"
                >
                  {QUESTIONS.map(q => (
                    <option key={q.id} value={q.title}>{q.title} (#LC {q.leetcodeNumber})</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[9px] font-mono text-[#666] uppercase font-bold tracking-wider">Your Explanation (Try writing in Hinglish / English):</label>
                <textarea
                  value={userExplanation}
                  onChange={(e) => setUserExplanation(e.target.value)}
                  placeholder="E.g., 'Two Sum ke liye main optimal binary hash map use karunga. Array scan karte hue, main diff = target - val store check karunga map me. Agar map me pehle se diff hai to direct indices return, else value map index ke sath add. Isse complexity O(N) ho jaegi dynamic table lookups ke sath.'"
                  rows={6}
                  className="w-full bg-[#0A0A0A] border border-[#1A1A1A] focus:border-[#C1A35F] rounded-sm p-3 text-xs md:text-sm text-white focus:outline-none focus:ring-1 focus:ring-[#C1A35F]/20 font-mono leading-relaxed"
                />
              </div>

              <button
                onClick={runMockInterviewer}
                disabled={loading || !userExplanation.trim()}
                className="w-full py-2.5 rounded-sm bg-[#C1A35F] text-black font-bold text-xs uppercase tracking-wider hover:bg-[#D4B97C] disabled:opacity-30 disabled:pointer-events-none transition flex items-center justify-center gap-2 cursor-pointer shadow"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <MessageSquare className="w-4 h-4" />}
                <span>Grade Interview Logic</span>
              </button>
            </div>
          )}

          {/* 3. Analyzer form */}
          {activeTab === "analyzer" && (
            <div className="flex flex-col gap-3">
              <h3 className="font-serif text-white font-medium text-sm">
                Complexity Assessor
              </h3>
              <p className="text-xs text-[#888]">
                Paste any custom code block (Python, C++, Java, JS/TS). Gemini will parse nested iterations and stack frames to evaluate actual Time and Space Big-O limits.
              </p>
              <textarea
                value={codeSnippet}
                onChange={(e) => setCodeSnippet(e.target.value)}
                rows={8}
                className="w-full bg-[#0A0A0A] border border-[#1A1A1A] focus:border-[#C1A35F] rounded-sm p-3 text-xs md:text-sm text-white focus:outline-none focus:ring-1 focus:ring-[#C1A35F]/20 font-mono leading-relaxed"
              />
              <button
                onClick={runAnalyzer}
                disabled={loading || !codeSnippet.trim()}
                className="w-full py-2.5 rounded-sm bg-[#C1A35F] text-black font-bold text-xs uppercase tracking-wider hover:bg-[#D4B97C] disabled:opacity-30 disabled:pointer-events-none transition flex items-center justify-center gap-2 cursor-pointer shadow"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Cpu className="w-4 h-4" />}
                <span>Evaluate Big-O Complexity</span>
              </button>
            </div>
          )}

          {/* 4. Finder form */}
          {activeTab === "finder" && (
            <div className="flex flex-col gap-3">
              <h3 className="font-serif text-white font-medium text-sm">
                Similar Pattern Relator
              </h3>
              <p className="text-xs text-[#888]">
                Type any algorithm or question name. Gemini will scan standard cheatsheets to locate related sister questions that share identical pattern-thinking steps.
              </p>
              
              <div className="flex flex-col gap-1">
                <label className="text-[9px] font-mono text-[#666] uppercase font-bold tracking-wider">Question / Algorithm Title:</label>
                <input
                  type="text"
                  value={targetQuestionName}
                  onChange={(e) => setTargetQuestionName(e.target.value)}
                  placeholder="E.g., LRU Cache, Merge Sort, Kadane's..."
                  className="w-full bg-[#0A0A0A] border border-[#1A1A1A] rounded-sm p-2 text-xs text-white focus:outline-none focus:border-[#C1A35F]"
                />
              </div>

              <button
                onClick={runFinder}
                disabled={loading || !targetQuestionName.trim()}
                className="w-full py-2.5 rounded-sm bg-[#C1A35F] text-black font-bold text-xs uppercase tracking-wider hover:bg-[#D4B97C] disabled:opacity-30 disabled:pointer-events-none transition flex items-center justify-center gap-2 cursor-pointer shadow"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Share2 className="w-4 h-4" />}
                <span>Find Connected Questions</span>
              </button>
            </div>
          )}

        </div>

        {/* Right Result box (6 cols) */}
        <div className="lg:col-span-6 min-h-[300px] bg-[#121212] border border-[#1A1A1A] rounded-sm p-5 flex flex-col justify-center relative shadow-lg overflow-hidden">
          <span className="text-[10px] font-mono text-[#666] uppercase font-bold tracking-wider absolute top-4 left-4 z-10">
            WORKBENCH RESULTS:
          </span>

          {loading && (
            <div className="flex flex-col items-center justify-center gap-3 py-12 animate-fade-in">
              <Loader2 className="w-8 h-8 text-[#C1A35F] animate-spin" />
              <span className="text-xs text-[#888] font-mono uppercase tracking-wider">Gemini is synthesizing DSA patterns...</span>
            </div>
          )}

          {!loading && !predictorResult && !mockResult && !analyzerResult && !finderResult && (
            <div className="flex flex-col items-center justify-center text-center gap-3 py-12">
              <HelpCircle className="w-10 h-10 text-[#C1A35F]/20" />
              <span className="text-xs font-mono uppercase tracking-wider text-[#888]">No result synthesized yet</span>
              <p className="text-xs text-[#666] font-sans max-w-xs">
                Fill the study card form and click execution buttons to query the server-side Gemini system.
              </p>
            </div>
          )}

          {/* Render Predictor Result */}
          {!loading && predictorResult && (
            <div className="flex flex-col gap-4 py-4 animate-fade-in text-xs sm:text-sm">
              <div className="p-4.5 rounded-sm bg-[#0A0A0A] border border-[#1A1A1A] border-l-4 border-l-[#C1A35F]">
                <span className="text-[9px] font-mono text-[#C1A35F] font-bold block uppercase tracking-wider">CLASSIFIED PATTERN:</span>
                <span className="text-lg font-serif italic text-white">{predictorResult.patternName || "Undetermined"}</span>
              </div>

              <div className="flex flex-col gap-1 font-sans">
                <span className="text-[9px] font-mono text-[#666] uppercase font-bold tracking-wider">INTUITION (HINGLISH):</span>
                <p className="text-[#888] leading-relaxed bg-[#0A0A0A] p-3 rounded-sm border border-[#1A1A1A]">
                  {predictorResult.intuition}
                </p>
              </div>

              <div className="flex flex-col gap-1 font-sans">
                <span className="text-[9px] font-mono text-[#666] uppercase font-bold tracking-wider">SUGGESTED IMPLEMENTATION PATH:</span>
                <div className="bg-[#0A0A0A] p-3 rounded-sm border border-[#1A1A1A] flex flex-col gap-2">
                  {Array.isArray(predictorResult.suggestedApproach) ? (
                    predictorResult.suggestedApproach.map((step: string, i: number) => (
                      <div key={i} className="flex gap-2 items-start">
                        <span className="text-[#C1A35F] font-mono font-bold shrink-0">{i+1}.</span>
                        <span className="text-[#888] text-xs">{step}</span>
                      </div>
                    ))
                  ) : (
                    <p className="leading-relaxed text-[#888] text-xs">{predictorResult.suggestedApproach}</p>
                  )}
                </div>
              </div>

              {predictorResult.complexity && (
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-sm bg-[#0A0A0A] border border-[#1A1A1A] flex flex-col gap-0.5">
                    <span className="text-[9px] font-mono text-[#666] uppercase font-bold tracking-wider">TIME</span>
                    <span className="text-sm font-mono font-bold text-[#C1A35F]">{predictorResult.complexity.time || "O(N)"}</span>
                  </div>
                  <div className="p-3 rounded-sm bg-[#0A0A0A] border border-[#1A1A1A] flex flex-col gap-0.5">
                    <span className="text-[9px] font-mono text-[#666] uppercase font-bold tracking-wider">SPACE</span>
                    <span className="text-sm font-mono font-bold text-[#C1A35F]">{predictorResult.complexity.space || "O(1)"}</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Render Mock Interviewer Result */}
          {!loading && mockResult && (
            <div className="flex flex-col gap-4 py-4 animate-fade-in text-xs sm:text-sm">
              <div className="flex items-center justify-between p-4.5 rounded-sm bg-[#0A0A0A] border border-[#1A1A1A] border-l-4 border-l-[#00FF41]">
                <div>
                  <span className="text-[9px] font-mono text-[#00FF41] font-bold block uppercase tracking-wider">CLARITY SCORE:</span>
                  <span className="text-2xl font-mono font-extrabold text-white">{mockResult.clarityScore || 0}/100</span>
                </div>
                <div className="text-3xl shrink-0">
                  {mockResult.clarityScore >= 80 ? "🔥" : mockResult.clarityScore >= 50 ? "👍" : "😟"}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 rounded-sm bg-[#00FF41]/5 border border-[#00FF41]/20 flex flex-col gap-1 font-sans">
                  <span className="text-[9px] font-mono text-[#00FF41] font-bold uppercase tracking-wider">STRENGTHS:</span>
                  <p className="text-xs text-[#888] leading-relaxed">{mockResult.strengths}</p>
                </div>
                <div className="p-3 rounded-sm bg-red-500/5 border border-red-500/20 flex flex-col gap-1 font-sans">
                  <span className="text-[9px] font-mono text-red-400 font-bold uppercase tracking-wider">GAPS & MISSING DETAILS:</span>
                  <p className="text-xs text-[#888] leading-relaxed">{mockResult.gaps}</p>
                </div>
              </div>

              <div className="flex flex-col gap-1 font-sans">
                <span className="text-[9px] font-mono text-[#666] uppercase font-bold tracking-wider">ACTIONABLE TIPS (HINGLISH):</span>
                <div className="bg-[#0A0A0A] p-3 rounded-sm border border-[#1A1A1A] flex flex-col gap-2">
                  {Array.isArray(mockResult.suggestions) ? (
                    mockResult.suggestions.map((tip: string, i: number) => (
                      <div key={i} className="flex gap-2 items-start">
                        <span className="text-[#00FF41] shrink-0 mt-0.5">✓</span>
                        <span className="text-xs text-[#888]">{tip}</span>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-[#888]">{mockResult.suggestions}</p>
                  )}
                </div>
              </div>

              {mockResult.nextQuestion && (
                <div className="p-3.5 rounded-sm bg-[#C1A35F]/5 border border-[#C1A35F]/20 flex flex-col gap-1 font-sans">
                  <span className="text-[9px] font-mono text-[#C1A35F] font-bold uppercase tracking-wider">FOLLOW-UP INTERVIEWER CHALLENGE:</span>
                  <p className="text-xs text-white leading-relaxed italic">"{mockResult.nextQuestion}"</p>
                </div>
              )}
            </div>
          )}

          {/* Render Complexity Result */}
          {!loading && analyzerResult && (
            <div className="flex flex-col gap-4 py-4 animate-fade-in text-xs sm:text-sm">
              <div className="grid grid-cols-2 gap-3">
                <div className="p-4.5 rounded-sm bg-[#0A0A0A] border border-[#1A1A1A] border-l-4 border-l-[#C1A35F] flex flex-col">
                  <span className="text-[9px] font-mono text-[#C1A35F] font-bold block uppercase tracking-wider">TIME COMPLEXITY:</span>
                  <span className="text-xl font-mono font-bold text-white mt-1">{analyzerResult.timeComplexity || "O(N)"}</span>
                </div>
                <div className="p-4.5 rounded-sm bg-[#0A0A0A] border border-[#1A1A1A] border-l-4 border-l-[#C1A35F] flex flex-col">
                  <span className="text-[9px] font-mono text-[#C1A35F] font-bold block uppercase tracking-wider">SPACE COMPLEXITY:</span>
                  <span className="text-xl font-mono font-bold text-white mt-1">{analyzerResult.spaceComplexity || "O(1)"}</span>
                </div>
              </div>

              <div className="flex flex-col gap-1 font-sans">
                <span className="text-[9px] font-mono text-[#666] uppercase font-bold tracking-wider">TIME SCALE DETAILED PROOF:</span>
                <p className="text-xs text-[#888] leading-relaxed bg-[#0A0A0A] p-3 rounded-sm border border-[#1A1A1A]">
                  {analyzerResult.timeExplanation}
                </p>
              </div>

              <div className="flex flex-col gap-1 font-sans">
                <span className="text-[9px] font-mono text-[#666] uppercase font-bold tracking-wider">SPACE BOUND PROOF:</span>
                <p className="text-xs text-[#888] leading-relaxed bg-[#0A0A0A] p-3 rounded-sm border border-[#1A1A1A]">
                  {analyzerResult.spaceExplanation}
                </p>
              </div>

              {analyzerResult.optimizationHint && (
                <div className="p-3.5 rounded-sm bg-[#00FF41]/5 border border-[#00FF41]/20 flex items-center gap-2 font-sans">
                  <span className="text-lg">💡</span>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[9px] font-mono text-[#00FF41] font-bold uppercase tracking-wider">OPTIMIZATION SUGGESTION:</span>
                    <p className="text-xs text-[#888]">{analyzerResult.optimizationHint}</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Render Similar Finder Result */}
          {!loading && finderResult && (
            <div className="flex flex-col gap-4 py-4 animate-fade-in text-xs sm:text-sm">
              <div className="p-4 rounded-sm bg-[#0A0A0A] border border-[#1A1A1A] flex flex-col">
                <span className="text-[9px] font-mono text-[#666] uppercase font-bold block tracking-wider">CLASSIFIED PARADIGM:</span>
                <span className="text-base font-serif font-medium text-[#C1A35F] mt-0.5">{finderResult.pattern || "Undetermined Pattern"}</span>
              </div>

              <div className="flex flex-col gap-2.5">
                <span className="text-[9px] font-mono text-[#666] uppercase font-bold block tracking-wider">CONNECTED QUESTIONS GRAPH:</span>
                {Array.isArray(finderResult.similarQuestions) && finderResult.similarQuestions.length > 0 ? (
                  finderResult.similarQuestions.map((q: any, i: number) => (
                    <div key={i} className="p-3.5 rounded-sm bg-[#0A0A0A] border border-[#1A1A1A] flex flex-col gap-1 hover:border-[#C1A35F]/30 transition shadow-inner">
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] font-mono text-[#C1A35F] bg-[#C1A35F]/10 px-2 py-0.5 rounded-sm font-bold">#LC {q.leetcodeNumber || "NA"}</span>
                        <span className="font-serif font-medium text-white text-xs">{q.name}</span>
                      </div>
                      <p className="text-xs text-[#888] font-sans mt-0.5 leading-relaxed">
                        {q.reason}
                      </p>
                    </div>
                  ))
                ) : (
                  <span className="text-xs text-[#666] italic">No direct standard matches located in sheet index.</span>
                )}
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
