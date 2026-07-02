import React, { useState } from "react";
import { 
  ChevronRight, 
  Compass, 
  Layers, 
  Bookmark, 
  CheckCircle2, 
  Sparkles,
  Search,
  ExternalLink
} from "lucide-react";
import { QUESTIONS } from "../data/cheatsheetData";

interface PatternMapProps {
  completedIds: Set<string>;
  bookmarkedIds: Set<string>;
  onSelectQuestion: (questionId: string) => void;
}

export default function PatternMap({
  completedIds,
  bookmarkedIds,
  onSelectQuestion
}: PatternMapProps) {
  
  const [selectedNode, setSelectedNode] = useState<string | null>("Two Pointers");

  // Core Patterns list
  const patternsList = [
    {
      name: "Two Pointers",
      desc: "Sorted linear scans converging from outer boundaries, or maintaining relative slide margins.",
      questions: ["Q1", "Q30", "Q11", "Q18", "Q31"],
      color: "#C1A35F", // gold
      coords: { x: 150, y: 150 },
      icon: "👆"
    },
    {
      name: "Sliding Window",
      desc: "Contiguous subsegments resizing dynamically as window bounds expand and contract.",
      questions: ["Q31", "Q49"],
      color: "#D4B97C", // soft gold
      coords: { x: 450, y: 110 },
      icon: "🪟"
    },
    {
      name: "Monotonic Stack",
      desc: "LIFO collections containing strictly increasing/decreasing items for nearest larger neighbor scans.",
      questions: ["Q47", "Q48", "Q49"],
      color: "#888888", // muted grey
      coords: { x: 650, y: 220 },
      icon: "🥞"
    },
    {
      name: "Dynamic Programming",
      desc: "Memoized overlapping subproblem states computed top-down or tabulated bottom-up.",
      questions: ["Q4", "Q104", "Q105"],
      color: "#C1A35F", // gold
      coords: { x: 350, y: 250 },
      icon: "📈"
    },
    {
      name: "Backtracking",
      desc: "Recursive exploration of choice paths with progressive insertions and coordinate undos (backtrack).",
      questions: ["Q40", "Q41"],
      color: "#E5A93C", // golden brass
      coords: { x: 120, y: 350 },
      icon: "🔄"
    },
    {
      name: "Binary Search",
      desc: "Divide and conquer boundaries check continually splitting candidate search fields by half.",
      questions: ["Q42", "Q43", "Q44"],
      color: "#00FF41", // green
      coords: { x: 550, y: 360 },
      icon: "🔎"
    }
  ];

  const activePatternObj = patternsList.find(p => p.name === selectedNode);

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-[10px] font-mono tracking-wider text-[#666] uppercase">
        <span>Workspace</span>
        <ChevronRight className="w-3 h-3 text-[#555]" />
        <span className="text-[#C1A35F] font-semibold">Pattern Map</span>
      </div>

      {/* Title */}
      <div className="border-b border-[#1A1A1A] pb-6">
        <span className="text-[10px] uppercase tracking-[0.3em] text-[#C1A35F] mb-1">Interactive Paradigms</span>
        <h1 className="font-serif italic text-3xl text-white flex items-center gap-3">
          <Compass className="w-6 h-6 text-[#C1A35F] not-italic" />
          <span>Interactive Pattern Map</span>
        </h1>
        <p className="text-xs text-[#888] mt-1 font-sans">
          Click on any paradigm node in the relational graph to inspect linked cheatsheet questions and logic summaries.
        </p>
      </div>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column (8 cols): Interactive SVG Canvas */}
        <div className="lg:col-span-8 bg-[#121212] border border-[#1A1A1A] rounded-sm p-4 overflow-hidden relative shadow-lg animate-fade-in">
          <span className="text-[10px] font-mono text-[#666] uppercase font-bold tracking-wider absolute top-4 left-4 z-10">
            RELATIONAL ARCHITECTURE GRAPH
          </span>

          <div className="w-full overflow-x-auto mt-6">
            <svg 
              viewBox="0 0 800 450" 
              className="w-full min-w-[650px] aspect-[16/9] select-none"
            >
              {/* Draw Connection Lines first (behind nodes) */}
              {patternsList.map((p1, idx1) => {
                return patternsList.map((p2, idx2) => {
                  if (idx1 >= idx2) return null;
                  
                  // Check if they share any overlapping questions
                  const shared = p1.questions.some(q => p2.questions.includes(q));
                  if (!shared) return null;

                  return (
                    <line
                      key={`${idx1}-${idx2}`}
                      x1={p1.coords.x}
                      y1={p1.coords.y}
                      x2={p2.coords.x}
                      y2={p2.coords.y}
                      stroke="#222222"
                      strokeWidth="2"
                      strokeDasharray="4,4"
                      className="animate-pulse"
                    />
                  );
                });
              })}

              {/* Draw nodes */}
              {patternsList.map((node) => {
                const isActive = selectedNode === node.name;
                return (
                  <g 
                    key={node.name}
                    className="cursor-pointer group"
                    onClick={() => setSelectedNode(node.name)}
                  >
                    {/* Glowing outer shadow ring */}
                    <circle
                      cx={node.coords.x}
                      cy={node.coords.y}
                      r={isActive ? "38" : "30"}
                      fill="transparent"
                      stroke={node.color}
                      strokeWidth={isActive ? "2" : "1"}
                      strokeOpacity={isActive ? "0.8" : "0.2"}
                      className="transition-all duration-300 group-hover:stroke-opacity-70"
                    />

                    {/* Central bubble */}
                    <circle
                      cx={node.coords.x}
                      cy={node.coords.y}
                      r={isActive ? "30" : "25"}
                      fill="#0A0A0A"
                      stroke={isActive ? node.color : "#1A1A1A"}
                      strokeWidth="2"
                      className="transition-all duration-300"
                    />

                    {/* Icon Emoji */}
                    <text
                      x={node.coords.x}
                      y={node.coords.y + 4}
                      textAnchor="middle"
                      className="text-base"
                    >
                      {node.icon}
                    </text>

                    {/* Label Text below node */}
                    <text
                      x={node.coords.x}
                      y={node.coords.y + (isActive ? "54" : "46")}
                      textAnchor="middle"
                      className={`text-[9px] font-mono tracking-wider uppercase transition-all duration-300 fill-current ${isActive ? "fill-[#C1A35F]" : "fill-[#666]"}`}
                    >
                      {node.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Right Column (4 cols): Selected Node Details Panel */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <h2 className="font-serif italic text-lg text-white flex items-center gap-2">
            <Sparkles className="w-4.5 h-4.5 text-[#C1A35F]" />
            <span>Paradigm Inspector</span>
          </h2>

          {activePatternObj ? (
            <div className="bg-[#121212] border border-[#1A1A1A] rounded-sm p-5 flex flex-col gap-4 shadow-md">
              <div>
                <span className="text-[10px] font-mono font-bold tracking-wider text-[#C1A35F] uppercase">
                  ACTIVE SELECTION:
                </span>
                <h3 className="font-serif text-white font-medium text-lg mt-0.5">
                  {activePatternObj.name}
                </h3>
                <p className="text-xs text-[#888] font-sans mt-2 leading-relaxed">
                  {activePatternObj.desc}
                </p>
              </div>

              <div className="h-px bg-[#1A1A1A]" />

              <div className="flex flex-col gap-2.5">
                <span className="text-[10px] font-mono text-[#666] uppercase font-bold tracking-wider">
                  LINKED QUESTIONS ({activePatternObj.questions.length})
                </span>
                <div className="flex flex-col gap-2">
                  {activePatternObj.questions.map((qId) => {
                    const qObj = QUESTIONS.find(q => q.id === qId);
                    if (!qObj) return null;
                    const isDone = completedIds.has(qObj.id);
                    const isBookmarked = bookmarkedIds.has(qObj.id);

                    return (
                      <div
                        key={qId}
                        onClick={() => onSelectQuestion(qId)}
                        className="p-3 bg-[#0A0A0A] border border-[#1A1A1A] hover:border-[#C1A35F]/40 rounded-sm flex items-center justify-between gap-3 cursor-pointer group transition"
                      >
                        <div className="flex flex-col min-w-0 pr-2">
                          <span className="text-[10px] font-mono text-[#666]">#LC {qObj.leetcodeNumber}</span>
                          <span className="text-xs font-serif font-medium text-white group-hover:text-[#C1A35F] truncate transition">
                            {qObj.title}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0 text-xs">
                          {isBookmarked && <span className="text-xs">📌</span>}
                          {isDone ? <span className="text-[#00FF41] text-xs">✓</span> : <span className="text-[#666] text-[9px] font-mono">⬜</span>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center border border-[#1A1A1A] rounded-sm bg-[#121212]/30 flex flex-col items-center justify-center gap-2">
              <Compass className="w-8 h-8 text-[#555]" />
              <span className="text-xs font-mono uppercase tracking-wider text-[#888]">Select a node to inspect details</span>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
