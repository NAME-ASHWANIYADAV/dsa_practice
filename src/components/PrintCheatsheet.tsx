import React, { useState } from "react";
import { 
  Printer, 
  ChevronRight, 
  Layers, 
  Info, 
  Check, 
  X,
  Plus,
  Eye,
  EyeOff
} from "lucide-react";
import { QUESTIONS, TOPICS } from "../data/cheatsheetData";

export default function PrintCheatsheet() {
  const [selectedTopicId, setSelectedTopicId] = useState<string>("all");
  const [denseMode, setDenseMode] = useState(false);
  const [includeExplanations, setIncludeExplanations] = useState(true);

  const filteredQuestions = selectedTopicId === "all"
    ? QUESTIONS
    : QUESTIONS.filter(q => q.topicId === selectedTopicId);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex flex-col gap-6 animate-fade-in print-container">
      {/* Breadcrumbs - Hidden on Print */}
      <div className="flex items-center gap-2 text-[10px] font-mono tracking-wider text-[#666] uppercase no-print">
        <span>Workspace</span>
        <ChevronRight className="w-3 h-3 text-[#555]" />
        <span className="text-[#C1A35F] font-semibold">Print Manual</span>
      </div>

      {/* Hero Header - Hidden on Print */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#1A1A1A] pb-6 no-print">
        <div>
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#C1A35F] mb-1">Export Vault</span>
          <h1 className="font-serif italic text-3xl text-white flex items-center gap-3">
            <Printer className="w-6 h-6 text-[#C1A35F] not-italic" />
            <span>Revision PDF / Print Manual</span>
          </h1>
          <p className="text-xs text-[#888] mt-1 font-sans">
            Export a high-contrast printable booklet of all 123 pattern maps. Perfect for offline review.
          </p>
        </div>

        <button
          onClick={handlePrint}
          className="px-5 py-2.5 rounded-sm bg-[#C1A35F] hover:bg-[#D4B97C] text-black font-bold text-xs uppercase tracking-wider transition flex items-center gap-2 shrink-0 self-start md:self-auto cursor-pointer shadow-md"
        >
          <Printer className="w-4 h-4" />
          <span>Launch Print Manager</span>
        </button>
      </div>

      {/* Configuration Toolbar - Hidden on Print */}
      <div className="bg-[#121212] border border-[#1A1A1A] rounded-sm p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
        <div className="flex items-center gap-4 flex-wrap">
          {/* Topic filter */}
          <div className="flex flex-col gap-1">
            <span className="text-[9px] font-mono text-[#666] font-bold uppercase tracking-wider">Filter Topic:</span>
            <select
              value={selectedTopicId}
              onChange={(e) => setSelectedTopicId(e.target.value)}
              className="bg-[#0A0A0A] border border-[#1A1A1A] rounded-sm px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-[#C1A35F] cursor-pointer font-sans"
            >
              <option value="all">All 13 Topics (123 Questions)</option>
              {TOPICS.map(topic => (
                <option key={topic.id} value={topic.id}>{topic.name} ({topic.questionCount})</option>
              ))}
            </select>
          </div>

          {/* Include logic toggle */}
          <div className="flex flex-col gap-1">
            <span className="text-[9px] font-mono text-[#666] font-bold uppercase tracking-wider">Layout Style:</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setDenseMode(!denseMode)}
                className={`px-3 py-1.5 rounded-sm text-[11px] uppercase tracking-wider font-semibold transition cursor-pointer border ${
                  denseMode 
                    ? "bg-[#C1A35F]/10 border-[#C1A35F] text-[#C1A35F]" 
                    : "bg-[#0A0A0A] border-[#1A1A1A] text-[#888] hover:text-white"
                }`}
              >
                {denseMode ? "⚡ Dense Grid" : "📄 Multi-Page Book"}
              </button>

              <button
                onClick={() => setIncludeExplanations(!includeExplanations)}
                className={`px-3 py-1.5 rounded-sm text-[11px] uppercase tracking-wider font-semibold transition cursor-pointer border ${
                  includeExplanations 
                    ? "bg-[#C1A35F]/10 border-[#C1A35F] text-[#C1A35F]" 
                    : "bg-[#0A0A0A] border-[#1A1A1A] text-[#888] hover:text-white"
                }`}
              >
                {includeExplanations ? "✓ With Descriptions" : "✗ Headings Only"}
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 text-[10px] text-[#888] font-mono">
          <Info className="w-4 h-4 text-[#C1A35F]" />
          <span>Tip: Chrome "Save as PDF" works best.</span>
        </div>
      </div>

      {/* Manual Layout for Printing */}
      <div className="flex flex-col gap-5 print-booklet">
        {/* Print Header Cover - Hidden on UI, Visible on Print */}
        <div className="hidden print:block text-center border-b-2 border-black pb-6 mb-8">
          <h1 className="text-3xl font-serif italic font-bold tracking-tight text-black">Striver 123 DSA Pattern Revision Manual</h1>
          <p className="text-xs text-gray-600 font-mono mt-1">Generated dynamically from DSA revision workbook dashboard</p>
          <div className="grid grid-cols-2 gap-4 max-w-md mx-auto mt-4 text-[10px] font-mono">
            <div>Scope: {selectedTopicId === "all" ? "Full Syllabus" : selectedTopicId}</div>
            <div>Questions Count: {filteredQuestions.length}</div>
          </div>
        </div>

        {denseMode ? (
          /* Dense Table Grid Layout (highly paper efficient!) */
          <div className="bg-white text-black border border-gray-300 rounded-sm overflow-hidden shadow-sm">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-gray-100 border-b border-gray-300 font-mono font-bold text-[10px] text-gray-700">
                  <th className="p-3">Q#</th>
                  <th className="p-3">Topic</th>
                  <th className="p-3">Question Title</th>
                  <th className="p-3">Pattern / Subtitle</th>
                  <th className="p-3">Time Complexity</th>
                  <th className="p-3">Space Complexity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredQuestions.map((q) => (
                  <tr key={q.id} className="hover:bg-gray-50 transition font-sans">
                    <td className="p-3 font-mono font-bold text-gray-500">Q{q.leetcodeNumber}</td>
                    <td className="p-3 font-semibold text-gray-600">{q.topic}</td>
                    <td className="p-3 font-bold text-gray-900">{q.title}</td>
                    <td className="p-3 text-gray-700">{q.subtitle}</td>
                    <td className="p-3 font-mono font-bold">{q.sections.complexity.time}</td>
                    <td className="p-3 font-mono font-bold">{q.sections.complexity.space}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          /* High-Fidelity Expanded Book Style Layout */
          <div className="flex flex-col gap-6">
            {filteredQuestions.map((q) => (
              <div 
                key={q.id}
                className="bg-[#121212] print:bg-white print:text-black border border-[#1A1A1A] print:border-gray-300 rounded-sm p-5 flex flex-col gap-3 shadow print:shadow-none page-break"
              >
                <div className="flex items-center justify-between border-b border-[#1A1A1A]/50 print:border-gray-300 pb-2 flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-mono text-[#C1A35F] bg-[#C1A35F]/10 print:bg-gray-100 print:text-gray-800 px-2 py-0.5 rounded-sm font-bold uppercase">
                      #LC {q.leetcodeNumber}
                    </span>
                    <h3 className="font-serif font-medium text-base md:text-lg text-white print:text-black">
                      {q.title}
                    </h3>
                  </div>
                  <span className="text-[10px] font-mono tracking-wider text-[#D4B97C] font-bold uppercase">{q.topic}</span>
                </div>

                <div className="flex flex-col gap-1 font-sans">
                  <span className="text-[9px] font-mono text-[#666] print:text-gray-500 uppercase font-bold tracking-wider">PATTERN SUMMARY:</span>
                  <p className="text-xs text-white print:text-black font-semibold font-serif italic">{q.subtitle}</p>
                </div>

                {includeExplanations && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-1">
                    <div className="flex flex-col gap-1 text-xs">
                      <span className="text-[9px] font-mono text-[#C1A35F] font-bold uppercase tracking-wider">1. RECOGNITION TRIGGERS:</span>
                      <p className="leading-relaxed text-[#888] print:text-gray-700">{q.sections.recognition}</p>
                    </div>

                    <div className="flex flex-col gap-1 text-xs">
                      <span className="text-[9px] font-mono text-[#00FF41] font-bold uppercase tracking-wider">2. CORE INTUITION (HINGLISH):</span>
                      <p className="leading-relaxed text-[#888] print:text-gray-700">{q.sections.coreLogic}</p>
                    </div>

                    <div className="flex flex-col gap-1 text-xs">
                      <span className="text-[9px] font-mono text-[#D4B97C] font-bold uppercase tracking-wider">3. MEMORY TRICK KEY:</span>
                      <p className="leading-relaxed text-[#888] print:text-gray-700">{q.sections.memoryTrick}</p>
                    </div>

                    <div className="flex flex-col gap-1 text-xs">
                      <span className="text-[9px] font-mono text-[#666] font-bold uppercase tracking-wider">4. TIME & SPACE AUX:</span>
                      <p className="font-mono font-bold text-[#C1A35F] print:text-gray-900">
                        Time: {q.sections.complexity.time} | Space: {q.sections.complexity.space}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
