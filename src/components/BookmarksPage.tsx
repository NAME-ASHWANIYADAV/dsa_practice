import React, { useMemo } from "react";
import { 
  ChevronRight, 
  Bookmark, 
  Layers, 
  CheckCircle2, 
  X,
  Trash2,
  ExternalLink
} from "lucide-react";
import { QUESTIONS } from "../data/cheatsheetData";

interface BookmarksPageProps {
  completedIds: Set<string>;
  bookmarkedIds: Set<string>;
  onSelectQuestion: (questionId: string) => void;
  onClearAllBookmarks: () => void;
  onToggleBookmark: (questionId: string, event: React.MouseEvent) => void;
}

export default function BookmarksPage({
  completedIds,
  bookmarkedIds,
  onSelectQuestion,
  onClearAllBookmarks,
  onToggleBookmark
}: BookmarksPageProps) {
  
  const bookmarkedList = useMemo(() => {
    return QUESTIONS.filter(q => bookmarkedIds.has(q.id));
  }, [bookmarkedIds]);

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-[10px] font-mono tracking-wider text-[#666] uppercase">
        <span>Workspace</span>
        <ChevronRight className="w-3 h-3 text-[#555]" />
        <span className="text-[#C1A35F] font-semibold">Bookmarks</span>
      </div>

      {/* Hero Title */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#1A1A1A] pb-6">
        <div>
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#C1A35F] mb-1">Saved Records</span>
          <h1 className="font-serif italic text-3xl text-white flex items-center gap-3">
            <Bookmark className="w-6 h-6 text-[#C1A35F] not-italic" />
            <span>Weak Spot Bookmarks</span>
          </h1>
          <p className="text-xs text-[#888] mt-1 font-sans">
            Review and reinforce questions you have flagged to build automatic patterns recognition.
          </p>
        </div>

        {bookmarkedList.length > 0 && (
          <button 
            onClick={onClearAllBookmarks}
            className="px-4 py-2 rounded-sm bg-red-500/10 border border-red-500/20 text-red-500 text-[11px] uppercase tracking-wide font-mono hover:bg-red-500/20 transition cursor-pointer flex items-center gap-1.5 shrink-0 self-start sm:self-auto"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear All Bookmarks</span>
          </button>
        )}
      </div>

      {/* Results */}
      <div className="flex flex-col gap-3">
        {bookmarkedList.length === 0 ? (
          <div className="p-16 text-center border border-[#1A1A1A] rounded-sm bg-[#121212]/30 flex flex-col items-center justify-center gap-3.5 shadow-inner">
            <Bookmark className="w-10 h-10 text-[#555]" />
            <span className="text-xs font-semibold text-[#888] uppercase tracking-wider font-mono">Your bookmarks sheet is empty</span>
            <p className="text-xs text-[#666] font-sans max-w-sm">
              As you revise questions, flag complex topics or formulas to keep them in this dedicated vault.
              As you revise, flag weak items here.
            </p>
          </div>
        ) : (
          bookmarkedList.map((q) => {
            const isDone = completedIds.has(q.id);
            return (
              <div 
                key={q.id}
                onClick={() => onSelectQuestion(q.id)}
                className="bg-[#121212] border border-[#1A1A1A] hover:border-[#C1A35F]/40 rounded-sm p-4.5 transition cursor-pointer flex items-center justify-between gap-4 group shadow-md"
              >
                <div className="flex flex-col gap-1 min-w-0 pr-4">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[9px] font-mono font-bold tracking-wide uppercase text-[#C1A35F] bg-[#C1A35F]/10 px-2 py-0.5 rounded-sm">{q.topic}</span>
                    <span className="text-[10px] font-mono text-[#666]">#LC {q.leetcodeNumber}</span>
                  </div>
                  <h3 className="font-serif font-medium text-white group-hover:text-[#C1A35F] transition truncate mt-0.5">
                    {q.title}
                  </h3>
                  <p className="text-xs text-[#888] font-serif italic">{q.subtitle}</p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <div className="flex items-center gap-2 text-xs">
                    {isDone ? (
                      <span className="bg-[#00FF41]/10 text-[#00FF41] border border-[#00FF41]/20 text-[9px] px-1.5 py-0.5 rounded-sm font-mono font-bold">REVISED</span>
                    ) : (
                      <span className="bg-[#1A1A1A] text-[#666] text-[9px] px-1.5 py-0.5 rounded-sm font-mono font-bold">PENDING</span>
                    )}
                  </div>
                  {/* Remove Button */}
                  <button
                    onClick={(e) => onToggleBookmark(q.id, e)}
                    className="p-1.5 rounded-sm border border-[#1A1A1A] hover:border-red-500/30 text-[#666] hover:text-red-500 hover:bg-red-500/10 transition"
                    aria-label="Remove bookmark"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <ChevronRight className="w-5 h-5 text-[#555] group-hover:text-white group-hover:translate-x-1 transition" />
                </div>
              </div>
            );
          })
        )}
      </div>

    </div>
  );
}
