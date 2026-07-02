import React from "react";
import { 
  BarChart2, 
  Search, 
  Layers, 
  Bookmark, 
  Flame, 
  Shuffle, 
  Code, 
  Compass, 
  BookOpen, 
  Sparkles,
  Link,
  ChevronLeft,
  ChevronRight,
  Printer
} from "lucide-react";
import { TOPICS } from "../data/cheatsheetData";

interface SidebarProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
  completedCountMap: Record<string, number>; // topicId -> count
  totalBookmarks: number;
}

export default function Sidebar({ currentRoute, onNavigate, completedCountMap, totalBookmarks }: SidebarProps) {
  // Translate icons to Lucide components
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Layers": return <Layers className="w-4 h-4" />;
      case "Grid": return <BarChart2 className="w-4 h-4" />;
      case "Link": return <Link className="w-4 h-4" />;
      default: return <BookOpen className="w-4 h-4" />;
    }
  };

  const isRouteActive = (route: string) => {
    if (route === "/workspace" && currentRoute === "/workspace") return true;
    return currentRoute === route || currentRoute.startsWith(route + "/");
  };

  return (
    <aside className="w-60 h-screen fixed top-0 left-0 bg-[#0D0D0D] border-r border-[#1A1A1A] flex flex-col justify-between z-30 no-print">
      {/* Upper Brand + Navigation Section */}
      <div className="flex flex-col overflow-y-auto">
        {/* Brand Logo Header */}
        <div 
          onClick={() => onNavigate("/")}
          className="h-16 border-b border-[#1A1A1A] flex flex-col justify-center px-6 cursor-pointer hover:bg-[#121212] transition"
        >
          <span className="text-[9px] uppercase tracking-[0.3em] text-[#C1A35F] -mb-1">
            Institutional DSA Manual
          </span>
          <span className="font-serif font-medium text-lg tracking-wide text-white italic">
            Aurelius <span className="font-light not-italic text-[#C1A35F]">Revision</span>
          </span>
        </div>

        {/* Global Search shortcut button */}
        <div className="p-4">
          <button 
            onClick={() => onNavigate("/workspace/search")}
            className="w-full flex items-center justify-between bg-[#121212] hover:bg-[#1A1A1A] border border-[#1A1A1A] hover:border-[#C1A35F]/30 px-3 py-2 rounded-sm text-xs text-[#666] hover:text-[#888] transition cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <Search className="w-3.5 h-3.5 text-[#666]" />
              <span className="font-mono text-[10px] tracking-wide uppercase">Search manual...</span>
            </span>
            <span className="bg-[#1A1A1A] text-[#888] border border-[#222] px-1.5 py-0.5 rounded-sm text-[8px] font-mono font-medium">CTRL+K</span>
          </button>
        </div>

        {/* Navigation Categories */}
        <div className="flex flex-col gap-1.5 px-3">
          {/* REVISE GROUP */}
          <div className="flex flex-col gap-0.5">
            <span className="px-3 py-1 text-[9px] font-bold tracking-[0.25em] text-[#555] uppercase font-mono">
              REVISE
            </span>
            <button
              onClick={() => onNavigate("/workspace")}
              className={`flex items-center justify-between px-3 py-2 rounded-sm text-xs tracking-wide transition font-medium cursor-pointer ${
                isRouteActive("/workspace") && currentRoute === "/workspace"
                  ? "bg-[#C1A35F]/10 text-[#C1A35F] border-l border-[#C1A35F]"
                  : "text-[#888] hover:text-white hover:bg-[#121212]"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <BarChart2 className="w-4 h-4" />
                <span className="font-serif italic font-medium">Dashboard</span>
              </span>
            </button>

            <button
              onClick={() => onNavigate("/workspace/search")}
              className={`flex items-center justify-between px-3 py-2 rounded-sm text-xs tracking-wide transition font-medium cursor-pointer ${
                isRouteActive("/workspace/search")
                  ? "bg-[#C1A35F]/10 text-[#C1A35F] border-l border-[#C1A35F]"
                  : "text-[#888] hover:text-white hover:bg-[#121212]"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Search className="w-4 h-4" />
                <span className="font-serif italic font-medium">Search & Filter</span>
              </span>
            </button>

            <button
              onClick={() => onNavigate("/flashcards")}
              className={`flex items-center justify-between px-3 py-2 rounded-sm text-xs tracking-wide transition font-medium cursor-pointer ${
                isRouteActive("/flashcards")
                  ? "bg-[#C1A35F]/10 text-[#C1A35F] border-l border-[#C1A35F]"
                  : "text-[#888] hover:text-white hover:bg-[#121212]"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Flame className="w-4 h-4" />
                <span className="font-serif italic font-medium">Flashcards</span>
              </span>
            </button>

            <button
              onClick={() => onNavigate("/workspace/random")}
              className={`flex items-center justify-between px-3 py-2 rounded-sm text-xs tracking-wide transition font-medium cursor-pointer ${
                currentRoute === "/workspace/random"
                  ? "bg-[#C1A35F]/10 text-[#C1A35F] border-l border-[#C1A35F]"
                  : "text-[#888] hover:text-white hover:bg-[#121212]"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Shuffle className="w-4 h-4" />
                <span className="font-serif italic font-medium">Random Sample</span>
              </span>
            </button>

            <button
              onClick={() => onNavigate("/workspace/tools")}
              className={`flex items-center justify-between px-3 py-2 rounded-sm text-xs tracking-wide transition font-medium cursor-pointer ${
                isRouteActive("/workspace/tools")
                  ? "bg-[#C1A35F]/10 text-[#C1A35F] border-l border-[#C1A35F]"
                  : "text-[#888] hover:text-white hover:bg-[#121212]"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 text-[#C1A35F]" />
                <span className="font-serif italic font-medium text-[#C1A35F]">AI Revision Lab</span>
              </span>
              <span className="bg-[#C1A35F]/10 text-[#C1A35F] text-[8px] font-mono tracking-wider font-bold px-1.5 py-0.5 rounded-sm border border-[#C1A35F]/20">GEMINI</span>
            </button>
          </div>

          <div className="h-px bg-[#1A1A1A] my-2" />

          {/* TOPICS LIST GROUP */}
          <div className="flex flex-col gap-0.5">
            <span className="px-3 py-1 text-[9px] font-bold tracking-[0.25em] text-[#555] uppercase font-mono">
              TOPICS
            </span>
            <div className="max-h-[220px] overflow-y-auto flex flex-col gap-0.5 pr-1">
              {TOPICS.map((topic) => {
                const completedCount = completedCountMap[topic.id] || 0;
                const isCompletedAll = completedCount === topic.questionCount;
                return (
                  <button
                    key={topic.id}
                    onClick={() => onNavigate(`/workspace/topic/${topic.id}`)}
                    className={`flex items-center justify-between px-3 py-1.5 rounded-sm text-[11px] transition font-medium cursor-pointer ${
                      currentRoute === `/workspace/topic/${topic.id}`
                        ? "bg-[#C1A35F]/10 text-[#C1A35F]"
                        : "text-[#888] hover:text-white hover:bg-[#121212]"
                    }`}
                  >
                    <span className="flex items-center gap-2 truncate">
                      <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${isCompletedAll ? "bg-[#00FF41]" : completedCount > 0 ? "bg-[#C1A35F]" : "bg-transparent border border-[#1A1A1A]"}`} />
                      <span className="truncate">{topic.name}</span>
                    </span>
                    <span className="text-[9px] bg-[#121212] px-1.5 py-0.5 rounded-sm text-[#888] border border-[#1A1A1A]">
                      {completedCount}/{topic.questionCount}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="h-px bg-[#1A1A1A] my-2" />

          {/* TRACK GROUP */}
          <div className="flex flex-col gap-0.5">
            <span className="px-3 py-1 text-[9px] font-bold tracking-[0.25em] text-[#555] uppercase font-mono">
              TRACK
            </span>
            <button
              onClick={() => onNavigate("/workspace/progress")}
              className={`flex items-center justify-between px-3 py-2 rounded-sm text-xs tracking-wide transition font-medium cursor-pointer ${
                isRouteActive("/workspace/progress")
                  ? "bg-[#C1A35F]/10 text-[#C1A35F] border-l border-[#C1A35F]"
                  : "text-[#888] hover:text-white hover:bg-[#121212]"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <BarChart2 className="w-4 h-4" />
                <span className="font-serif italic font-medium">Progress Tracker</span>
              </span>
            </button>

            <button
              onClick={() => onNavigate("/workspace/bookmarks")}
              className={`flex items-center justify-between px-3 py-2 rounded-sm text-xs tracking-wide transition font-medium cursor-pointer ${
                isRouteActive("/workspace/bookmarks")
                  ? "bg-[#C1A35F]/10 text-[#C1A35F] border-l border-[#C1A35F]"
                  : "text-[#888] hover:text-white hover:bg-[#121212]"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Bookmark className="w-4 h-4" />
                <span className="font-serif italic font-medium">Bookmarks</span>
              </span>
              {totalBookmarks > 0 && (
                <span className="bg-[#C1A35F]/10 text-[#C1A35F] text-[9px] font-mono font-bold px-1.5 py-0.5 rounded-sm border border-[#C1A35F]/20">
                  {totalBookmarks}
                </span>
              )}
            </button>
          </div>

          <div className="h-px bg-[#1A1A1A] my-2" />

          {/* META GROUP */}
          <div className="flex flex-col gap-0.5 pb-6">
            <span className="px-3 py-1 text-[9px] font-bold tracking-[0.25em] text-[#555] uppercase font-mono">
              META
            </span>
            <button
              onClick={() => onNavigate("/workspace/patterns")}
              className={`flex items-center justify-between px-3 py-2 rounded-sm text-xs tracking-wide transition font-medium cursor-pointer ${
                isRouteActive("/workspace/patterns")
                  ? "bg-[#C1A35F]/10 text-[#C1A35F] border-l border-[#C1A35F]"
                  : "text-[#888] hover:text-white hover:bg-[#121212]"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Compass className="w-4 h-4" />
                <span className="font-serif italic font-medium">Pattern Map</span>
              </span>
            </button>
            <button
              onClick={() => onNavigate("/cheatsheet")}
              className={`flex items-center justify-between px-3 py-2 rounded-sm text-xs tracking-wide transition font-medium cursor-pointer ${
                isRouteActive("/cheatsheet")
                  ? "bg-[#C1A35F]/10 text-[#C1A35F] border-l border-[#C1A35F]"
                  : "text-[#888] hover:text-white hover:bg-[#121212]"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Printer className="w-4 h-4" />
                <span className="font-serif italic font-medium">Print Cheatsheet</span>
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Sidebar Footer User Card */}
      <div className="p-4 border-t border-[#1A1A1A] bg-[#121212] flex flex-col gap-2">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-sm bg-[#C1A35F]/10 flex items-center justify-center font-serif italic font-bold text-[#C1A35F] text-xs border border-[#C1A35F]/20">
            AY
          </div>
          <div className="flex flex-col truncate">
            <span className="text-xs font-semibold text-white truncate font-serif italic">Ashwani Yadav</span>
            <span className="text-[9px] font-mono text-[#666] truncate">22ashwaniyadav@gmail.com</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
