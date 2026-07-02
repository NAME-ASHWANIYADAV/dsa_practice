import React, { useState, useEffect, useRef } from "react";
import { 
  ArrowRight, 
  Layers, 
  CheckCircle2, 
  AlertTriangle, 
  Network, 
  Flame, 
  Clock, 
  Play, 
  Sparkles, 
  FileCode, 
  BookOpen, 
  Search,
  BookMarked
} from "lucide-react";

interface LandingPageProps {
  onLaunchWorkspace: (initialRoute?: string) => void;
}

export default function LandingPage({ onLaunchWorkspace }: LandingPageProps) {
  const [activeSection, setActiveSection] = useState(0);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Sections list for right side dot-navigation
  const sections = [
    { title: "Hero", id: "hero" },
    { title: "The Problem", id: "problem" },
    { title: "The Method", id: "method" },
    { title: "Pattern Engine", id: "patterns" },
    { title: "Brain Flow", id: "flow" },
    { title: "Memory Tricks", id: "tricks" },
    { title: "Live Demo", id: "demo" },
    { title: "Coverage", id: "coverage" },
    { title: "Numbers", id: "numbers" },
    { title: "Before vs After", id: "comparison" },
    { title: "About Ashwani", id: "author" },
    { title: "Start Now", id: "cta" },
  ];

  // Monitor scrolling to highlight the active section in navigation
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight / 2;
      let currentIdx = 0;
      for (let i = 0; i < sectionRefs.current.length; i++) {
        const ref = sectionRefs.current[i];
        if (ref && scrollPos >= ref.offsetTop && scrollPos < ref.offsetTop + ref.offsetHeight) {
          currentIdx = i;
          break;
        }
      }
      setActiveSection(currentIdx);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (index: number) => {
    sectionRefs.current[index]?.scrollIntoView({ behavior: "smooth" });
    setActiveSection(index);
  };

  // State for Section 1 Interactive Element: Hero Typing Animation Card
  const [heroStep, setHeroStep] = useState(0);
  const heroSections = [
    { label: "1. Question Recognition", text: "Two Sum: Array + Target Sum → Complement lookup index standard.", color: "border-orange-500", glow: "rgba(240,136,62,0.3)" },
    { label: "2. Brain Flow", text: "Iterate array → calculate diff = target - current → check map.", color: "border-blue-500", glow: "rgba(88,166,255,0.3)" },
    { label: "3. Core Logic", text: "HashMap lookup is O(1). Store visited values dynamically.", color: "border-green-500", glow: "rgba(63,185,80,0.3)" },
    { label: "4. Memory Trick", text: "🧠 Dost ki talaash: register mein check karo, partner mila?", color: "border-pink-500", glow: "rgba(247,120,186,0.3)" },
    { label: "5. Interview Explanation", text: "Explain O(N²) first, then explain HashMap lookup optimization O(N).", color: "border-cyan-500", glow: "rgba(57,210,192,0.3)" },
    { label: "6. Edge Cases", text: "Same element twice validation check; arrays of size < 2.", color: "border-red-500", glow: "rgba(248,81,73,0.3)" },
    { label: "7. Similar Patterns", description: "4Sum, 3Sum, Subarray Sum Equal K.", color: "border-yellow-500", glow: "rgba(227,179,65,0.3)" },
    { label: "8. Complexity", text: "Time: O(N) | Space: O(N) auxiliary.", color: "border-purple-500", glow: "rgba(188,140,255,0.3)" },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroStep((prev) => (prev + 1) % heroSections.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  // Section 4 Search Interactive State
  const [searchTerm, setSearchTerm] = useState("sorted");
  const patternMatches = [
    { key: "sorted + pair sum", val: "Two Pointers (Left-Right converge)", matched: true },
    { key: "window continuously sliding", val: "Sliding Window Maximum", matched: true },
    { key: "maximize / minimize choices", val: "Dynamic Programming (DP)", matched: false },
    { key: "all combinations / permutations", val: "Recursive Backtracking", matched: false },
    { key: "next greater / smaller element", val: "Monotonic Stack", matched: false },
  ];

  const getFilteredPatterns = () => {
    if (!searchTerm) return patternMatches;
    return patternMatches.map(p => ({
      ...p,
      matched: p.key.toLowerCase().includes(searchTerm.toLowerCase()) || p.val.toLowerCase().includes(searchTerm.toLowerCase())
    }));
  };

  // Section 6 Interactive State (Flip Cards)
  const [flippedCards, setFlippedCards] = useState<Record<number, boolean>>({});
  const memoryTricksData = [
    { id: 1, name: "Sliding Window", trick: "Window ko ghar ki tarah imagine karo — saman shift karo", emoji: "🏠" },
    { id: 2, name: "Kadane's Algorithm", trick: "Positive loot bag mein rakh, negative se restart kar", emoji: "💰" },
    { id: 3, name: "Stack", trick: "Last entered pehle niklega — canteen ki stack plates", emoji: "🥞" },
    { id: 4, name: "Binary Search", trick: "Answer range mein chhupa hai — aadha aadha kaato", emoji: "✂️" },
    { id: 5, name: "DFS Graph", trick: "Ek raaste pe end tak jao — blind alley traversal", emoji: "🏃‍♂️" },
    { id: 6, name: "LRU Cache", trick: "VIP counter queue: last accessed matches head, tail evict", emoji: "🎟️" },
  ];

  const toggleCardFlip = (id: number) => {
    setFlippedCards(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // Stats Counters state
  const [counterTriggered, setCounterTriggered] = useState(false);
  const [counts, setCounts] = useState({ questions: 0, topics: 0, tricks: 0, hours: 0 });

  useEffect(() => {
    if (activeSection === 8 && !counterTriggered) {
      setCounterTriggered(true);
      let q = 0;
      let t = 0;
      let tr = 0;
      let h = 0;
      const interval = setInterval(() => {
        let done = true;
        if (q < 123) { q = Math.min(123, q + 3); done = false; }
        if (t < 13) { t = Math.min(13, t + 1); done = false; }
        if (tr < 984) { tr = Math.min(984, tr + 24); done = false; }
        if (h < 8) { h = Math.min(8, h + 1); done = false; }
        
        setCounts({ questions: q, topics: t, tricks: tr, hours: h });
        if (done) clearInterval(interval);
      }, 30);
    }
  }, [activeSection, counterTriggered]);

  return (
    <div className="relative min-h-screen bg-[#0d1117] text-[#e6edf3] font-sans selection:bg-[#39d2c0] selection:text-[#0d1117] overflow-x-hidden">
      
      {/* Sticky Header */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-[#0d1117]/80 backdrop-blur-md border-b border-[#30363d] flex items-center justify-between px-6 md:px-12 z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#39d2c0] to-[#bc8cff] flex items-center justify-center font-display font-bold text-[#0d1117] text-lg shadow-md">
            D
          </div>
          <span className="font-display font-semibold text-lg tracking-tight bg-gradient-to-r from-[#e6edf3] to-[#8b949e] bg-clip-text text-transparent">
            DSA Revision <span className="text-[#39d2c0] text-xs font-mono font-normal">v1.2</span>
          </span>
        </div>
        <div className="flex items-center gap-6">
          <button 
            onClick={() => onLaunchWorkspace("/workspace")}
            className="px-4 py-1.5 rounded-md text-sm font-medium border border-[#30363d] hover:border-[#39d2c0]/40 transition text-[#8b949e] hover:text-[#e6edf3]"
          >
            Open Workspace
          </button>
          <button 
            onClick={() => onLaunchWorkspace("/workspace")}
            className="flex items-center gap-1 bg-[#39d2c0] hover:bg-[#30bfae] text-[#0d1117] px-4 py-1.5 rounded-md text-sm font-semibold shadow-lg shadow-[#39d2c0]/15 hover:shadow-[#39d2c0]/25 transition"
          >
            Start Revising <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Floating Dot Navigation (Right edge) */}
      <nav className="fixed right-6 top-1/2 -translate-y-1/2 flex flex-col gap-3.5 z-40 hidden md:flex">
        {sections.map((sec, idx) => (
          <button
            key={sec.id}
            onClick={() => scrollToSection(idx)}
            className="group relative flex items-center justify-end"
            aria-label={`Scroll to ${sec.title}`}
          >
            <span className="absolute right-6 px-2 py-1 rounded bg-[#161b22] border border-[#30363d] text-xs text-[#8b949e] opacity-0 group-hover:opacity-100 transition duration-200 pointer-events-none whitespace-nowrap">
              {sec.title}
            </span>
            <div 
              className={`w-3 h-3 rounded-full border transition-all duration-300 ${
                activeSection === idx 
                  ? "bg-[#39d2c0] border-[#39d2c0] scale-125 shadow-[0_0_8px_#39d2c0]" 
                  : "bg-transparent border-[#30363d] group-hover:border-[#8b949e]"
              }`}
            />
          </button>
        ))}
      </nav>

      {/* 12 SCROLL SECTIONS */}

      {/* SECTION 1: HERO */}
      <div 
        ref={(el) => { sectionRefs.current[0] = el; }}
        className="min-h-screen flex flex-col justify-center pt-20 px-6 md:px-24"
      >
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <span className="text-xs font-mono tracking-wider text-[#f0883e] bg-[#f0883e]/10 border border-[#f0883e]/30 px-3 py-1 rounded-full w-max">
              INTERVIEW REVISION SYSTEM
            </span>
            <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-[#e6edf3] leading-tight">
              See a Question → <span className="bg-gradient-to-r from-[#39d2c0] to-[#bc8cff] bg-clip-text text-transparent">Recognize the Pattern</span> → Explain the Logic → Write Code. <span className="bg-gradient-to-r from-[#39d2c0] to-[#bc8cff] bg-clip-text text-transparent">In Under 60 Seconds.</span>
            </h1>
            <p className="text-lg text-[#8b949e]">
              123 high-yield DSA questions. Unique 8-section brain format. Easy Hinglish (jaise dost samjha raha ho). Built by <span className="text-[#39d2c0]">Ashwani Yadav</span> for rapid last-day interview revision.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 border-t border-[#30363d] pt-6 text-[#8b949e]">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4.5 h-4.5 text-[#39d2c0]" />
                <span>123 Striver Questions</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4.5 h-4.5 text-[#39d2c0]" />
                <span>8 Sections per Q</span>
              </div>
              <div className="flex items-center gap-2 text-sm col-span-2 md:col-span-1">
                <CheckCircle2 className="w-4.5 h-4.5 text-[#39d2c0]" />
                <span>Easy Hinglish</span>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-4 mt-4">
              <button 
                onClick={() => onLaunchWorkspace("/workspace")}
                className="flex items-center gap-2 bg-gradient-to-r from-[#39d2c0] to-[#bc8cff] text-[#0d1117] font-semibold text-base px-6 py-3 rounded-lg shadow-lg hover:brightness-110 hover:shadow-[#39d2c0]/20 transition"
              >
                🚀 Launch Revision Workspace <ArrowRight className="w-5 h-5" />
              </button>
              <button 
                onClick={() => onLaunchWorkspace("/flashcards")}
                className="px-6 py-3 rounded-lg border border-[#30363d] text-sm font-medium hover:border-[#39d2c0]/40 transition text-[#8b949e] hover:text-[#e6edf3]"
              >
                🃏 Play Flashcards
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            {/* Typing Card Demo (Autoplay) */}
            <div 
              className={`w-full max-w-sm rounded-xl border bg-[#161b22] p-6 shadow-2xl transition-all duration-500`}
              style={{
                borderColor: heroSections[heroStep].color.split("-")[1] === "orange" ? "#f0883e" : 
                             heroSections[heroStep].color.split("-")[1] === "blue" ? "#58a6ff" :
                             heroSections[heroStep].color.split("-")[1] === "green" ? "#3fb950" :
                             heroSections[heroStep].color.split("-")[1] === "pink" ? "#f778ba" :
                             heroSections[heroStep].color.split("-")[1] === "cyan" ? "#39d2c0" :
                             heroSections[heroStep].color.split("-")[1] === "red" ? "#f85149" :
                             heroSections[heroStep].color.split("-")[1] === "yellow" ? "#e3b341" : "#bc8cff",
                boxShadow: `0 0 30px ${heroSections[heroStep].glow}`
              }}
            >
              <div className="flex items-center justify-between border-b border-[#30363d] pb-3 mb-4">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-[#f85149]" />
                  <div className="w-3 h-3 rounded-full bg-[#e3b341]" />
                  <div className="w-3 h-3 rounded-full bg-[#3fb950]" />
                </div>
                <span className="text-xs font-mono text-[#8b949e]">q53_brain_map.json</span>
              </div>
              <div className="flex flex-col gap-4 min-h-[160px]">
                <div className="text-[#8b949e] font-mono text-xs">QUESTION PREVIEW</div>
                <h3 className="font-display font-semibold text-lg text-[#e6edf3]">
                  Q1: Two Sum
                </h3>
                <div className="p-3 bg-[#0d1117] rounded-lg border border-[#30363d]">
                  <span className="text-xs font-mono text-[#bc8cff] block mb-1">
                    {heroSections[heroStep].label}
                  </span>
                  <p className="text-sm text-[#e6edf3] font-sans leading-relaxed animate-pulse">
                    {heroSections[heroStep].text || heroSections[heroStep].description}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex justify-between items-center text-xs text-[#8b949e]">
                <span>Clicking to next card...</span>
                <span className="font-mono bg-[#30363d] px-2 py-0.5 rounded text-[#e6edf3]">
                  {heroStep + 1} / 8
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: THE PROBLEM */}
      <div 
        ref={(el) => { sectionRefs.current[1] = el; }}
        className="min-h-screen flex flex-col justify-center px-6 md:px-24 bg-[#161b22]/40 border-y border-[#30363d]"
      >
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <span className="text-xs font-mono tracking-wider text-[#f85149] bg-[#f85149]/10 border border-[#f85149]/30 px-3 py-1 rounded-full w-max">
              THE REALITY
            </span>
            <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-[#e6edf3] leading-tight">
              You Solved 300+ Questions on LeetCode. But In the Interview, Your <span className="text-[#f85149]">Mind Goes Blank.</span>
            </h2>
            <p className="text-lg text-[#8b949e]">
              The problem isn't lack of practice. It's the revision method. You memorized solution code, not the core patterns. Code blocks forget inside 2 weeks, but structural thinking models stick for months.
            </p>
            <div className="flex flex-col gap-3 text-[#8b949e]">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-[#f85149] shrink-0 mt-1" />
                <span>90% of candidates can't intuitively explain their own approach during a call.</span>
              </div>
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-[#f85149] shrink-0 mt-1" />
                <span>Average memory recall after 14 days drops to just 15% of solved questions.</span>
              </div>
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-[#f85149] shrink-0 mt-1" />
                <span>"I solved this before but can't remember the exact trick" — every candidate ever.</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            {/* Terminal Interaction */}
            <div className="w-full max-w-sm rounded-xl border border-red-500/20 bg-[#0d1117] p-5 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-[#f85149]" />
              <div className="flex items-center justify-between border-b border-[#30363d] pb-2 mb-3">
                <span className="text-xs font-mono text-[#8b949e]">INTERVIEW TIMEOUT SIMULATOR</span>
                <span className="text-xs font-mono text-[#f85149] animate-pulse">● LIVE ERROR</span>
              </div>
              <div className="font-mono text-xs flex flex-col gap-2 leading-relaxed text-[#8b949e]">
                <p className="text-[#e6edf3]">
                  <span className="text-[#39d2c0] font-bold">Interviewer:</span> "Given an array, find two numbers that sum up to target."
                </p>
                <p className="text-[#8b949e] italic pl-2">
                  Searching brain... (300 LeetCode solved)
                </p>
                <p className="text-[#e6edf3] pl-2">
                  <span className="text-[#bc8cff] font-bold">You:</span> "Umm... sorting kar sakte hain, ya nested loops... ya fir..."
                </p>
                <p className="text-[#f85149] font-bold pl-2">
                  [Time elapsed: 4:45...]
                </p>
                <p className="text-[#f85149] font-bold pl-2">
                  [Time elapsed: 8:12... Candidate is silent.]
                </p>
                <div className="h-px bg-[#30363d] my-2" />
                <div className="p-2 bg-[#f85149]/10 border border-[#f85149]/20 rounded text-center text-[#f85149] font-bold text-sm">
                  ❌ REJECTED (Timeout & Lack of Intuition)
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 3: HOW IT WORKS */}
      <div 
        ref={(el) => { sectionRefs.current[2] = el; }}
        className="min-h-screen flex flex-col justify-center px-6 md:px-24"
      >
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-5 text-left">
            <span className="text-xs font-mono tracking-wider text-[#39d2c0] bg-[#39d2c0]/10 border border-[#39d2c0]/30 px-3 py-1 rounded-full w-max">
              THE METHOD
            </span>
            <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-[#e6edf3]">
              Not Notes. Not Code. A <span className="bg-gradient-to-r from-[#39d2c0] to-[#bc8cff] bg-clip-text text-transparent">Thinking System</span> That Makes Your Brain Click Instantly.
            </h2>
            <p className="text-[#8b949e] text-lg">
              Once your brain adapts to our structured 8-section layout, you no longer look at code. You see patterns.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
              {[
                { num: "1", title: "Question Recognition", desc: "Ye kis type ka question hai?" },
                { num: "2", title: "Brain Flow", desc: "Interview mein kaise sochna hai?" },
                { num: "3", title: "Core Logic", desc: "Intuition, easy Hinglish (no complex code)" },
                { num: "4", title: "Memory Trick", desc: "Analogies jo dimag se kabhi nahi bhoolegi" },
                { num: "5", title: "Interview Explanation", desc: "Interviewer ke samne kaise express karna hai" },
                { num: "6", title: "Edge Cases", desc: "Ye key spots bhoolne par error milega" },
                { num: "7", title: "Similar Patterns", desc: "Same logic se baki kaunse questions honge" },
                { num: "8", title: "Complexity", desc: "Big-O Time & Space analyses, that's it" }
              ].map((step) => (
                <div key={step.num} className="flex gap-3 bg-[#161b22] p-3 rounded-lg border border-[#30363d]">
                  <span className="font-display font-bold text-lg text-[#39d2c0] bg-[#39d2c0]/10 w-8 h-8 flex items-center justify-center rounded-md shrink-0">
                    {step.num}
                  </span>
                  <div className="flex flex-col">
                    <span className="font-semibold text-sm text-[#e6edf3]">{step.title}</span>
                    <span className="text-xs text-[#8b949e]">{step.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            {/* Circular Graphic Nodes */}
            <div className="w-80 h-80 relative flex items-center justify-center rounded-full border border-[#30363d] bg-[#0d1117] overflow-hidden">
              <div className="absolute w-64 h-64 border border-[#30363d]/60 rounded-full animate-spin [animation-duration:40s]" />
              <div className="absolute w-44 h-44 border border-[#30363d]/30 rounded-full animate-spin [animation-duration:20s] reverse" />
              <div className="z-10 bg-gradient-to-br from-[#161b22] to-[#1c2333] border border-[#39d2c0]/50 w-24 h-24 rounded-full flex flex-col items-center justify-center text-center p-2 shadow-2xl">
                <span className="text-[10px] font-mono text-[#39d2c0] tracking-wider uppercase">BRAIN OS</span>
                <span className="font-display font-bold text-xs">8 SECTIONS</span>
              </div>

              {/* Node points floating */}
              {[
                { angle: 0, icon: "🎯", color: "bg-[#f0883e]" },
                { angle: 45, icon: "🧠", color: "bg-[#58a6ff]" },
                { angle: 90, icon: "💡", color: "bg-[#3fb950]" },
                { angle: 135, icon: "🧠", color: "bg-[#f778ba]" },
                { angle: 180, icon: "🎤", color: "bg-[#39d2c0]" },
                { angle: 225, icon: "⚠️", color: "bg-[#f85149]" },
                { angle: 270, icon: "🔗", color: "bg-[#e3b341]" },
                { angle: 315, icon: "📊", color: "bg-[#bc8cff]" },
              ].map((n, i) => {
                const rad = (n.angle * Math.PI) / 180;
                const x = Math.cos(rad) * 115;
                const y = Math.sin(rad) * 115;
                return (
                  <div 
                    key={i} 
                    className={`absolute w-8 h-8 rounded-full ${n.color} text-[#0d1117] flex items-center justify-center font-bold text-sm shadow-md animate-bounce`}
                    style={{ 
                      transform: `translate(${x}px, ${y}px)`,
                      animationDelay: `${i * 150}ms`,
                      animationDuration: "2s"
                    }}
                  >
                    {n.icon}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 4: DEEP DIVE - Pattern Recognition Engine */}
      <div 
        ref={(el) => { sectionRefs.current[3] = el; }}
        className="min-h-screen flex flex-col justify-center px-6 md:px-24 bg-[#161b22]/30 border-y border-[#30363d]"
      >
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <span className="text-xs font-mono tracking-wider text-[#bc8cff] bg-[#bc8cff]/10 border border-[#bc8cff]/30 px-3 py-1 rounded-full w-max">
              SECTION 1 OF 8
            </span>
            <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-[#e6edf3]">
              Question Dekhte Hi Dimag Mein Click: <span className="text-[#39d2c0]">'Ye Us Type Ka Hai!'</span>
            </h2>
            <p className="text-lg text-[#8b949e]">
              Pattern recognition is the #1 skill separating top coders. We teach you how to analyze problem conditions (sorting, arrays, contiguous windows, trees) to immediately pinpoint the optimal approach.
            </p>
            <div className="p-4 rounded-xl bg-[#0d1117] border border-[#30363d] flex flex-col gap-3">
              <span className="text-xs font-mono text-[#8b949e]">EXAMPLE PATTERNS:</span>
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-sm py-1.5 border-b border-[#30363d]">
                  <span className="text-[#e6edf3]">"Sorted Array + Pairs Matching"</span>
                  <span className="text-[#39d2c0] font-mono">Two Pointers</span>
                </div>
                <div className="flex items-center justify-between text-sm py-1.5 border-b border-[#30363d]">
                  <span className="text-[#e6edf3]">"Contiguous subsegment resizing continuously"</span>
                  <span className="text-[#39d2c0] font-mono">Sliding Window</span>
                </div>
                <div className="flex items-center justify-between text-sm py-1.5">
                  <span className="text-[#e6edf3]">"Next greater index / monotonic sequence"</span>
                  <span className="text-[#39d2c0] font-mono">Monotonic Stack</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            {/* Interactive Pattern Matcher */}
            <div className="w-full max-w-sm rounded-xl border border-[#30363d] bg-[#161b22] p-5 shadow-2xl">
              <div className="flex flex-col gap-4">
                <span className="text-xs font-mono text-[#bc8cff]">INTERACTIVE PATTERN MATCH FILTER</span>
                <div className="relative">
                  <input 
                    type="text" 
                    value={searchTerm} 
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Try 'sorted' or 'window'..."
                    className="w-full bg-[#0d1117] border border-[#30363d] rounded-lg px-3 py-2 text-sm text-[#e6edf3] focus:border-[#39d2c0] focus:outline-none focus:ring-1 focus:ring-[#39d2c0]"
                  />
                  <Search className="w-4 h-4 text-[#8b949e] absolute right-3 top-3" />
                </div>
                <div className="flex flex-col gap-2 max-h-[180px] overflow-y-auto">
                  {getFilteredPatterns().map((p, i) => (
                    <div 
                      key={i} 
                      className={`p-2.5 rounded border transition-all duration-300 ${
                        p.matched 
                          ? "bg-[#39d2c0]/10 border-[#39d2c0]/30 glow-cyan scale-[1.01]" 
                          : "bg-[#0d1117]/40 border-transparent opacity-40"
                      }`}
                    >
                      <div className="text-xs text-[#8b949e] font-mono">{p.key}</div>
                      <div className="text-sm font-semibold text-[#e6edf3]">{p.val}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 5: DEEP DIVE - Brain Flow Thinking Maps */}
      <div 
        ref={(el) => { sectionRefs.current[4] = el; }}
        className="min-h-screen flex flex-col justify-center px-6 md:px-24"
      >
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <span className="text-xs font-mono tracking-wider text-[#bc8cff] bg-[#bc8cff]/10 border border-[#bc8cff]/30 px-3 py-1 rounded-full w-max">
              SECTION 2 OF 8
            </span>
            <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-[#e6edf3]">
              Think Like You're <span className="bg-gradient-to-r from-[#39d2c0] to-[#bc8cff] bg-clip-text text-transparent">Speaking Inside</span> Your Own Head
            </h2>
            <p className="text-lg text-[#8b949e]">
              Brain Flow lays out the inner monologue of a top developer. Instead of jump-starting with code, it helps you structure your thoughts from brute force to the final O(1) space optimizations.
            </p>
            <div className="bg-[#161b22] border border-[#30363d] p-4 rounded-xl leading-relaxed">
              <span className="text-xs font-mono text-[#bc8cff] block mb-2">INNER DIALOGUE:</span>
              <p className="text-sm italic text-[#e6edf3] font-sans">
                "Question padha... Sorted array hai, so brute force loops are simple. But arrays is sorted, left/right diverge converge pointer logic holds! Let's build pointers O(N)..."
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            {/* Interactive Flowchart */}
            <div className="w-full max-w-sm rounded-xl border border-[#30363d] bg-[#0d1117] p-5 shadow-2xl flex flex-col gap-4 relative">
              <span className="text-xs font-mono text-[#8b949e]">BRAIN PATHWAYS FLOW:</span>
              <div className="flex flex-col gap-3">
                <div className="bg-[#161b22] p-2 rounded border border-[#30363d] text-xs font-mono text-[#e6edf3] flex justify-between items-center">
                  <span>1. Parse Problem Definition</span>
                  <span className="text-[#3fb950]">✓ Checked</span>
                </div>
                <div className="w-px h-4 bg-[#30363d] ml-6" />
                <div className="bg-[#161b22] p-2 rounded border border-[#30363d] text-xs font-mono text-[#e6edf3] flex justify-between items-center">
                  <span>2. State Brute Force O(N²)</span>
                  <span className="text-[#3fb950]">✓ Explained</span>
                </div>
                <div className="w-px h-4 bg-[#30363d] ml-6" />
                <div className="bg-[#1c2333] p-2.5 rounded border border-[#39d2c0]/40 text-xs font-mono text-[#e6edf3] flex justify-between items-center animate-pulse">
                  <span>3. Pivot to Two-Pointer O(N)</span>
                  <span className="text-[#39d2c0] font-bold">● Active</span>
                </div>
                <div className="w-px h-4 bg-[#30363d] ml-6" />
                <div className="bg-[#161b22]/40 p-2 rounded border border-[#30363d]/40 text-xs font-mono text-[#8b949e] flex justify-between items-center">
                  <span>4. Implement Constant Space O(1)</span>
                  <span>Pending</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 6: DEEP DIVE - Memory Trick Vault */}
      <div 
        ref={(el) => { sectionRefs.current[5] = el; }}
        className="min-h-screen flex flex-col justify-center px-6 md:px-24 bg-[#161b22]/30 border-y border-[#30363d]"
      >
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <span className="text-xs font-mono tracking-wider text-[#bc8cff] bg-[#bc8cff]/10 border border-[#bc8cff]/30 px-3 py-1 rounded-full w-max">
              SECTION 4 OF 8
            </span>
            <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-[#e6edf3]">
              One Analogy. <span className="text-[#f778ba]">Never Forget.</span> Even After 6 Months.
            </h2>
            <p className="text-lg text-[#8b949e]">
              Visualizations, analogies, and quick Hindglish one-liners that embed complex algorithmic ideas directly into your subconscious. You don't memorize logic — you remember the story.
            </p>
            <p className="text-[#8b949e] text-sm">
              Click the cards on the right to flip them and uncover the memory analogies!
            </p>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            {/* Flip Card Grid */}
            <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
              {memoryTricksData.map((item) => (
                <div 
                  key={item.id} 
                  onClick={() => toggleCardFlip(item.id)}
                  className="cursor-pointer h-24 relative [perspective:1000px]"
                >
                  <div 
                    className={`absolute inset-0 w-full h-full rounded-xl transition-all duration-500 [transform-style:preserve-3d] ${
                      flippedCards[item.id] ? "[transform:rotateY(180deg)]" : ""
                    }`}
                  >
                    {/* Front */}
                    <div className="absolute inset-0 bg-[#161b22] border border-[#30363d] hover:border-[#39d2c0]/40 rounded-xl p-3 flex flex-col items-center justify-center text-center [backface-visibility:hidden]">
                      <span className="text-xl mb-1">{item.emoji}</span>
                      <span className="font-display font-medium text-xs text-[#e6edf3]">{item.name}</span>
                    </div>

                    {/* Back */}
                    <div className="absolute inset-0 bg-[#1c2333] border border-[#f778ba]/40 rounded-xl p-3 flex items-center justify-center text-center [backface-visibility:hidden] [transform:rotateY(180deg)]">
                      <p className="text-[10px] text-[#e6edf3] font-sans leading-normal">
                        {item.trick}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 7: THE READER EXPERIENCE */}
      <div 
        ref={(el) => { sectionRefs.current[6] = el; }}
        className="min-h-screen flex flex-col justify-center px-6 md:px-24"
      >
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6 text-left">
            <span className="text-xs font-mono tracking-wider text-[#39d2c0] bg-[#39d2c0]/10 border border-[#39d2c0]/30 px-3 py-1 rounded-full w-max">
              LIVE DEMO
            </span>
            <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-[#e6edf3]">
              This Is What Revision <span className="bg-gradient-to-r from-[#39d2c0] to-[#bc8cff] bg-clip-text text-transparent">Actually Feels Like.</span>
            </h2>
            <p className="text-lg text-[#8b949e]">
              A dynamic, gorgeous single-screen workspace containing our highly optimized question index, search panels, and interactive reading cards. Ready in dark-mode and print-ready formats.
            </p>
            <div className="flex flex-col gap-4 text-[#8b949e] text-sm">
              <div className="flex items-center gap-3">
                <BookOpen className="w-5 h-5 text-[#39d2c0]" />
                <span>Compact, clean, responsive reading cards.</span>
              </div>
              <div className="flex items-center gap-3">
                <Search className="w-5 h-5 text-[#39d2c0]" />
                <span>Fuzzy instant keyword searching (Ctrl+K).</span>
              </div>
              <div className="flex items-center gap-3">
                <BookMarked className="w-5 h-5 text-[#39d2c0]" />
                <span>Mark items as done or flag weak bookmarks.</span>
              </div>
            </div>
            <button 
              onClick={() => onLaunchWorkspace("/workspace")}
              className="mt-2 w-max flex items-center gap-2 bg-[#39d2c0] text-[#0d1117] font-semibold px-5 py-2.5 rounded-lg hover:bg-[#30bfae] transition"
            >
              Enter Workspace <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="lg:col-span-6 flex justify-center">
            {/* Screenshot Floating Interface Mock */}
            <div className="w-full max-w-md rounded-xl border border-[#30363d] bg-[#161b22] p-4 shadow-2xl relative">
              <div className="absolute top-0 left-0 right-0 h-1 bg-[#39d2c0] rounded-t-xl" />
              <div className="flex items-center justify-between border-b border-[#30363d] pb-2 mb-3">
                <span className="text-[10px] font-mono text-[#8b949e]">WORKSPACE MINI SCREENSHOT</span>
                <span className="text-[10px] bg-[#39d2c0]/10 text-[#39d2c0] px-1.5 py-0.5 rounded font-mono">Q53</span>
              </div>
              <div className="flex gap-3">
                <div className="w-1/3 border-r border-[#30363d] pr-2 flex flex-col gap-1.5 text-[8px] font-mono text-[#8b949e]">
                  <span className="font-bold text-[#e6edf3]">TOPICS</span>
                  <span className="text-[#39d2c0] bg-[#39d2c0]/10 p-1 rounded">Arrays & Matrix (12)</span>
                  <span className="p-1">Linked Lists (10)</span>
                  <span className="p-1">Trees & BST (30)</span>
                </div>
                <div className="w-2/3 flex flex-col gap-2">
                  <div className="p-2 bg-[#0d1117] rounded border border-[#f0883e]/30 border-l-4 border-l-[#f0883e]">
                    <span className="text-[8px] font-bold text-[#f0883e] block">1. QUESTION RECOGNITION</span>
                    <p className="text-[9px] text-[#e6edf3] leading-tight">Array sorted + target sum → complement lookup map.</p>
                  </div>
                  <div className="p-2 bg-[#0d1117] rounded border border-[#f778ba]/30 border-l-4 border-l-[#f778ba]">
                    <span className="text-[8px] font-bold text-[#f778ba] block">4. MEMORY TRICK</span>
                    <p className="text-[9px] text-[#e6edf3] leading-tight">🧠 Dost ki talaash inside hash map register!</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 8: TOPIC COVERAGE */}
      <div 
        ref={(el) => { sectionRefs.current[7] = el; }}
        className="min-h-screen flex flex-col justify-center px-6 md:px-24 bg-[#161b22]/30 border-y border-[#30363d]"
      >
        <div className="max-w-7xl mx-auto w-full flex flex-col items-center text-center gap-8">
          <div className="flex flex-col gap-4 max-w-3xl">
            <span className="text-xs font-mono tracking-wider text-[#39d2c0] bg-[#39d2c0]/10 border border-[#39d2c0]/30 px-3 py-1 rounded-full mx-auto w-max">
              COMPLETE COVERAGE
            </span>
            <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-[#e6edf3]">
              123 Questions. <span className="bg-gradient-to-r from-[#39d2c0] to-[#bc8cff] bg-clip-text text-transparent">Zero Gaps.</span>
            </h2>
            <p className="text-[#8b949e] text-lg">
              Based on Striver's SDE Revision Sheet — the most popular interview-grade collection in India. From basic Arrays to advanced Tries and Algorithms.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3.5 max-w-5xl mt-2">
            {[
              { name: "Arrays & Matrix", count: 12, color: "border-[#f0883e] hover:bg-[#f0883e]/5", topicId: "arrays_matrix" },
              { name: "Arrays Advanced", count: 7, color: "border-[#58a6ff] hover:bg-[#58a6ff]/5", topicId: "arrays_advanced" },
              { name: "Linked Lists", count: 10, color: "border-[#3fb950] hover:bg-[#3fb950]/5", topicId: "linked_lists" },
              { name: "Two Pointers & Greedy", count: 5, color: "border-[#e3b341] hover:bg-[#e3b341]/5", topicId: "two_pointers" },
              { name: "Recursion & Backtracking", count: 7, color: "border-[#bc8cff] hover:bg-[#bc8cff]/5", topicId: "recursion_backtracking" },
              { name: "Binary Search", count: 3, color: "border-[#39d2c0] hover:bg-[#39d2c0]/5", topicId: "binary_search" },
              { name: "Heaps & Stacks", count: 10, color: "border-[#f778ba] hover:bg-[#f778ba]/5", topicId: "heaps_stacks" },
              { name: "Strings", count: 11, color: "border-[#8b949e] hover:bg-[#8b949e]/5", topicId: "strings" },
              { name: "Trees & BST", count: 30, color: "border-[#bc8cff] hover:bg-[#bc8cff]/5", topicId: "trees_bst" },
              { name: "Graphs", count: 8, color: "border-[#58a6ff] hover:bg-[#58a6ff]/5", topicId: "graphs" },
              { name: "Dynamic Programming", count: 10, color: "border-[#f0883e] hover:bg-[#f0883e]/5", topicId: "dynamic_programming" },
              { name: "Trie", count: 6, color: "border-[#3fb950] hover:bg-[#3fb950]/5", topicId: "trie" },
              { name: "Algorithms", count: 4, color: "border-[#39d2c0] hover:bg-[#39d2c0]/5", topicId: "algorithms" },
            ].map((topic, i) => (
              <button 
                key={i}
                onClick={() => onLaunchWorkspace(`/workspace/topic/${topic.topicId}`)}
                className={`px-4 py-2 bg-[#161b22] border rounded-lg text-sm text-[#e6edf3] font-medium transition cursor-pointer flex items-center gap-2 ${topic.color}`}
              >
                <span>{topic.name}</span>
                <span className="text-xs bg-[#30363d] px-2 py-0.5 rounded-full text-[#8b949e]">
                  {topic.count}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION 9: IMPACT NUMBERS */}
      <div 
        ref={(el) => { sectionRefs.current[8] = el; }}
        className="min-h-screen flex flex-col justify-center px-6 md:px-24"
      >
        <div className="max-w-7xl mx-auto w-full flex flex-col items-center gap-12 text-center">
          <div className="flex flex-col gap-4">
            <span className="text-xs font-mono tracking-wider text-[#f0883e] bg-[#f0883e]/10 border border-[#f0883e]/30 px-3 py-1 rounded-full mx-auto w-max">
              BY THE NUMBERS
            </span>
            <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-[#e6edf3]">
              Built to Make You <span className="text-[#39d2c0]">Interview-Ready</span> in <span className="text-[#bc8cff]">One Night.</span>
            </h2>
            <p className="text-[#8b949e] text-lg max-w-2xl">
              Everything measured, optimized, and packed into a super-scannable interface. Keep track of what you've revised.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-5xl">
            {[
              { label: "Questions Covered", value: counts.questions, suffix: "", color: "text-[#39d2c0]", bg: "bg-[#39d2c0]/5 border-[#39d2c0]/20" },
              { label: "Topics Mapped", value: counts.topics, suffix: "", color: "text-[#bc8cff]", bg: "bg-[#bc8cff]/5 border-[#bc8cff]/20" },
              { label: "Memory Hacks", value: counts.tricks, suffix: "+", color: "text-[#f778ba]", bg: "bg-[#f778ba]/5 border-[#f778ba]/20" },
              { label: "Full Revision", value: counts.hours, suffix: " hrs", color: "text-[#3fb950]", bg: "bg-[#3fb950]/5 border-[#3fb950]/20" },
            ].map((card, i) => (
              <div key={i} className={`p-6 rounded-xl border flex flex-col justify-center items-center ${card.bg} glow-cyan`}>
                <span className={`font-display font-bold text-4xl md:text-5xl lg:text-6xl ${card.color} font-mono`}>
                  {card.value}{card.suffix}
                </span>
                <span className="text-sm font-medium text-[#8b949e] mt-2 block">
                  {card.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION 10: BEFORE vs AFTER */}
      <div 
        ref={(el) => { sectionRefs.current[9] = el; }}
        className="min-h-screen flex flex-col justify-center px-6 md:px-24 bg-[#161b22]/30 border-y border-[#30363d]"
      >
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-12 flex flex-col gap-4 text-center">
            <span className="text-xs font-mono tracking-wider text-[#39d2c0] bg-[#39d2c0]/10 border border-[#39d2c0]/30 px-3 py-1 rounded-full mx-auto w-max">
              THE DIFFERENCE
            </span>
            <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-[#e6edf3]">
              <span className="text-[#f85149]">Ratta Maarna</span> vs <span className="text-[#3fb950]">Pattern Samajhna.</span> Choose Wisely.
            </h2>
          </div>

          <div className="lg:col-span-6">
            <div className="p-6 rounded-xl border border-red-500/20 bg-[#161b22]/40 flex flex-col gap-4">
              <span className="text-xs font-mono font-bold text-[#f85149] tracking-wider uppercase bg-[#f85149]/10 w-max px-2 py-0.5 rounded">
                BEFORE (ROTATING HEAD REPEATER)
              </span>
              <ul className="flex flex-col gap-3 text-sm text-[#8b949e]">
                <li className="flex items-start gap-2">
                  <span className="text-[#f85149] font-bold">✕</span>
                  <span>Solved 300+ Leetcode questions but remember zero logic next week.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#f85149] font-bold">✕</span>
                  <span>"Ye question dekha tha but approach yaad nahi aa rahi..."</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#f85149] font-bold">✕</span>
                  <span>Five minutes awkward silence in interview.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#f85149] font-bold">✕</span>
                  <span>Copied and pasted code without building spatial intuition.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="p-6 rounded-xl border border-green-500/20 bg-[#161b22]/40 flex flex-col gap-4">
              <span className="text-xs font-mono font-bold text-[#3fb950] tracking-wider uppercase bg-[#3fb950]/10 w-max px-2 py-0.5 rounded">
                AFTER (STRUCTURAL BRAIN OS)
              </span>
              <ul className="flex flex-col gap-3 text-sm text-[#e6edf3]">
                <li className="flex items-start gap-2">
                  <span className="text-[#3fb950] font-bold">✓</span>
                  <span>123 high-yield questions revised with 100% crystal recall.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#3fb950] font-bold">✓</span>
                  <span>Immediate click: "This is Two-Pointer sliding because it's sorted!"</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#3fb950] font-bold">✓</span>
                  <span>Confidence to design and articulate approach under 60s.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#3fb950] font-bold">✓</span>
                  <span>New un-seen questions? "This is highly similar to sliding window maximum!"</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 11: BY ASHWANI YADAV */}
      <div 
        ref={(el) => { sectionRefs.current[10] = el; }}
        className="min-h-screen flex flex-col justify-center px-6 md:px-24"
      >
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <span className="text-xs font-mono tracking-wider text-[#39d2c0] bg-[#39d2c0]/10 border border-[#39d2c0]/30 px-3 py-1 rounded-full w-max">
              CREATED BY
            </span>
            <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-[#e6edf3]">
              A Developer Who <span className="text-[#f0883e]">Hated Memorizing</span> Code. So He Built A System Instead.
            </h2>
            <p className="text-lg text-[#8b949e]">
              Built from personal interview prep experiences. Every single question has been solved, deeply analyzed, and distilled into pure intuition.
            </p>
            <div className="p-5 rounded-xl border border-[#30363d] bg-[#161b22] flex flex-col gap-2 max-w-md">
              <span className="font-display font-bold text-base text-[#e6edf3]">Ashwani Yadav</span>
              <span className="text-xs font-mono text-[#39d2c0]">Software Developer & Instructor</span>
              <p className="text-xs text-[#8b949e] mt-1 italic">
                "These are my personal notes. The exact mental structures I used during my interviews to recognize patterns and write code instantly."
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            {/* Visual Code Block */}
            <div className="w-full max-w-sm rounded-xl border border-[#30363d] bg-[#0d1117] p-5 shadow-2xl font-mono text-xs text-[#8b949e] leading-relaxed">
              <div className="flex items-center gap-1.5 border-b border-[#30363d] pb-2 mb-3">
                <span className="text-[#bc8cff]">author_config.ts</span>
              </div>
              <p><span className="text-[#f778ba]">const</span> developer = &#123;</p>
              <p className="pl-4">name: <span className="text-[#39d2c0]">"Ashwani Yadav"</span>,</p>
              <p className="pl-4">role: <span className="text-[#39d2c0]">"Software Engineer"</span>,</p>
              <p className="pl-4">focus: [<span className="text-[#39d2c0]">"DSA"</span>, <span className="text-[#39d2c0]">"System Design"</span>],</p>
              <p className="pl-4">vision: <span className="text-[#bc8cff]">()</span> =&gt; &#123;</p>
              <p className="pl-8">return <span className="text-[#e3b341]">"Stop rote-memorization, start spatial logic mapping"</span>;</p>
              <p className="pl-4">&#125;</p>
              <p>&#125;;</p>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 12: CTA */}
      <div 
        ref={(el) => { sectionRefs.current[11] = el; }}
        className="min-h-screen flex flex-col justify-center px-6 md:px-24 bg-[#161b22]/40 border-t border-[#30363d]"
      >
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center gap-8">
          <span className="text-xs font-mono tracking-wider text-[#39d2c0] bg-[#39d2c0]/10 border border-[#39d2c0]/30 px-3 py-1 rounded-full w-max">
            READY FOR YOUR INTERVIEW?
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-[#e6edf3]">
            Stop Scrolling. <span className="bg-gradient-to-r from-[#39d2c0] to-[#bc8cff] bg-clip-text text-transparent">Start Revising.</span>
          </h2>
          <p className="text-[#8b949e] text-lg max-w-2xl">
            123 questions, 8 core sections each. Detailed patterns, analogies, memory cheats, search capabilities, progress trackers. Absolutely free and fully persistent offline.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
            <button 
              onClick={() => onLaunchWorkspace("/workspace")}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#39d2c0] to-[#bc8cff] text-[#0d1117] font-semibold text-lg shadow-lg hover:brightness-110 hover:shadow-[#39d2c0]/25 transition cursor-pointer flex items-center justify-center gap-2"
            >
              🚀 Launch Revision Workspace <ArrowRight className="w-5 h-5" />
            </button>
            <button 
              onClick={() => onLaunchWorkspace("/flashcards")}
              className="px-8 py-4 rounded-xl border border-[#30363d] bg-[#161b22] text-[#e6edf3] hover:border-[#39d2c0]/40 transition text-base font-semibold cursor-pointer flex items-center justify-center gap-2"
            >
              🃏 Play Flashcards
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
