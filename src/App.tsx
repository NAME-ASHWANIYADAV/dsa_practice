import React, { useState, useEffect } from "react";
import LandingPage from "./components/LandingPage";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import TopicView from "./components/TopicView";
import QuestionView from "./components/QuestionView";
import SearchPage from "./components/SearchPage";
import ProgressTracker from "./components/ProgressTracker";
import BookmarksPage from "./components/BookmarksPage";
import PatternMap from "./components/PatternMap";
import FlashcardMode from "./components/FlashcardMode";
import PrintCheatsheet from "./components/PrintCheatsheet";
import ToolsLab from "./components/ToolsLab";
import { QUESTIONS, TOPICS } from "./data/cheatsheetData";

export default function App() {
  // Navigation Route
  const [route, setRoute] = useState<string>("/");

  // Completed & Bookmarked persistent States
  const [completedIds, setCompletedIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem("dsa_completed_ids");
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });

  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem("dsa_bookmarked_ids");
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });

  // Confidence map persistent states: questionId -> "low" | "medium" | "high"
  const [confidenceMap, setConfidenceMap] = useState<Record<string, "low" | "medium" | "high">>(() => {
    try {
      const saved = localStorage.getItem("dsa_confidence_map");
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Last viewed question ID for continuation logic
  const [lastViewedQuestionId, setLastViewedQuestionId] = useState<string>(() => {
    return localStorage.getItem("dsa_last_viewed_qid") || "";
  });

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem("dsa_completed_ids", JSON.stringify(Array.from(completedIds)));
  }, [completedIds]);

  useEffect(() => {
    localStorage.setItem("dsa_bookmarked_ids", JSON.stringify(Array.from(bookmarkedIds)));
  }, [bookmarkedIds]);

  useEffect(() => {
    localStorage.setItem("dsa_confidence_map", JSON.stringify(confidenceMap));
  }, [confidenceMap]);

  useEffect(() => {
    if (lastViewedQuestionId) {
      localStorage.setItem("dsa_last_viewed_qid", lastViewedQuestionId);
    }
  }, [lastViewedQuestionId]);

  // Topic Completion Count mapper
  const completedCountMap = React.useMemo(() => {
    const map: Record<string, number> = {};
    TOPICS.forEach(t => { map[t.id] = 0; });
    QUESTIONS.forEach(q => {
      if (completedIds.has(q.id)) {
        map[q.topicId] = (map[q.topicId] || 0) + 1;
      }
    });
    return map;
  }, [completedIds]);

  // Global Keyboard listener for shortcuts (Ctrl+K, Arrows, B, D)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // 1. Ctrl+K (Fuzzy search)
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setRoute("/workspace/search");
      }

      // Inside QuestionView specific hotkeys
      if (route.startsWith("/workspace/question/")) {
        const questionId = route.replace("/workspace/question/", "");
        const qIndex = QUESTIONS.findIndex(q => q.id === questionId);

        if (qIndex !== -1) {
          // B -> Toggle Bookmark Weak Spot (skip if typing in input/textareas)
          const isTyping = document.activeElement?.tagName === "INPUT" || document.activeElement?.tagName === "TEXTAREA";
          if (!isTyping) {
            if (e.key.toLowerCase() === "b") {
              e.preventDefault();
              handleToggleBookmark(questionId);
            }
            // D -> Toggle Completion Done
            if (e.key.toLowerCase() === "d") {
              e.preventDefault();
              handleToggleComplete(questionId);
            }
            // Left Arrow -> Prev Question
            if (e.key === "ArrowLeft" && qIndex > 0) {
              e.preventDefault();
              handleSelectQuestion(QUESTIONS[qIndex - 1].id);
            }
            // Right Arrow -> Next Question
            if (e.key === "ArrowRight" && qIndex < QUESTIONS.length - 1) {
              e.preventDefault();
              handleSelectQuestion(QUESTIONS[qIndex + 1].id);
            }
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [route, completedIds, bookmarkedIds]);

  // Toggle Handlers
  const handleToggleComplete = (id: string, e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
    }
    setCompletedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleToggleBookmark = (id: string, e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
    }
    setBookmarkedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleSetConfidence = (id: string, level: "low" | "medium" | "high") => {
    setConfidenceMap((prev) => ({
      ...prev,
      [id]: level
    }));
  };

  const handleSelectQuestion = (id: string) => {
    setLastViewedQuestionId(id);
    setRoute(`/workspace/question/${id}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleClearAllBookmarks = () => {
    if (window.confirm("Are you sure you want to clear all weak spot bookmarks?")) {
      setBookmarkedIds(new Set());
    }
  };

  // Render Page based on Route State
  const renderWorkspaceContent = () => {
    if (route === "/workspace") {
      return (
        <Dashboard
          completedIds={completedIds}
          bookmarkedIds={bookmarkedIds}
          lastViewedQuestionId={lastViewedQuestionId}
          onNavigate={setRoute}
          onSelectQuestion={handleSelectQuestion}
        />
      );
    }

    if (route.startsWith("/workspace/topic/")) {
      const topicId = route.replace("/workspace/topic/", "");
      return (
        <TopicView
          topicId={topicId}
          completedIds={completedIds}
          bookmarkedIds={bookmarkedIds}
          confidenceMap={confidenceMap}
          onSelectQuestion={handleSelectQuestion}
          onToggleComplete={(id, e) => handleToggleComplete(id, e)}
          onToggleBookmark={(id, e) => handleToggleBookmark(id, e)}
        />
      );
    }

    if (route.startsWith("/workspace/question/")) {
      const questionId = route.replace("/workspace/question/", "");
      return (
        <QuestionView
          questionId={questionId}
          completedIds={completedIds}
          bookmarkedIds={bookmarkedIds}
          confidenceMap={confidenceMap}
          onSelectQuestion={handleSelectQuestion}
          onToggleComplete={(id) => handleToggleComplete(id)}
          onToggleBookmark={(id) => handleToggleBookmark(id)}
          onSetConfidence={handleSetConfidence}
          onNavigateTopic={(topicId) => setRoute(`/workspace/topic/${topicId}`)}
        />
      );
    }

    if (route === "/workspace/search") {
      return (
        <SearchPage
          completedIds={completedIds}
          bookmarkedIds={bookmarkedIds}
          onSelectQuestion={handleSelectQuestion}
        />
      );
    }

    if (route === "/workspace/progress") {
      return (
        <ProgressTracker
          completedIds={completedIds}
          bookmarkedIds={bookmarkedIds}
          confidenceMap={confidenceMap}
          onSelectQuestion={handleSelectQuestion}
        />
      );
    }

    if (route === "/workspace/bookmarks") {
      return (
        <BookmarksPage
          completedIds={completedIds}
          bookmarkedIds={bookmarkedIds}
          onSelectQuestion={handleSelectQuestion}
          onClearAllBookmarks={handleClearAllBookmarks}
          onToggleBookmark={(id, e) => handleToggleBookmark(id, e)}
        />
      );
    }

    if (route === "/workspace/patterns") {
      return (
        <PatternMap
          completedIds={completedIds}
          bookmarkedIds={bookmarkedIds}
          onSelectQuestion={handleSelectQuestion}
        />
      );
    }

    if (route === "/workspace/tools") {
      return <ToolsLab />;
    }

    if (route === "/flashcards") {
      return (
        <FlashcardMode
          confidenceMap={confidenceMap}
          onSetConfidence={handleSetConfidence}
          onNavigate={setRoute}
        />
      );
    }

    if (route === "/cheatsheet") {
      return <PrintCheatsheet />;
    }

    return (
      <Dashboard
        completedIds={completedIds}
        bookmarkedIds={bookmarkedIds}
        lastViewedQuestionId={lastViewedQuestionId}
        onNavigate={setRoute}
        onSelectQuestion={handleSelectQuestion}
      />
    );
  };

  // 1. Render Landing Page at "/" route
  if (route === "/") {
    return <LandingPage onLaunchWorkspace={(r) => setRoute(r || "/workspace")} />;
  }

  // 2. Render Full Workspace Layout for internal routing
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#D1D1D1] font-sans antialiased">
      {/* Fixed Sidebar navigation */}
      <Sidebar
        currentRoute={route}
        onNavigate={setRoute}
        completedCountMap={completedCountMap}
        totalBookmarks={bookmarkedIds.size}
      />

      {/* Main Workspace Frame container */}
      <main className="pl-60 min-h-screen">
        {/* Top Navbar Header */}
        <header className="h-16 border-b border-[#1A1A1A] bg-[#121212]/90 backdrop-blur-md sticky top-0 px-8 flex items-center justify-between z-20 no-print">
          <div className="flex items-center gap-2.5">
            <div className="w-1.5 h-1.5 rounded-full bg-[#00FF41] animate-pulse" />
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#C1A35F] font-mono">WORKSPACE CONTEXT ACTIVE</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setRoute("/cheatsheet")}
              className="text-[11px] uppercase tracking-[0.1em] text-[#888] hover:text-[#C1A35F] transition font-mono border border-[#1A1A1A] hover:border-[#C1A35F]/30 bg-[#121212] px-3.5 py-1.5 rounded-sm cursor-pointer flex items-center gap-1.5"
            >
              <span>Print Manual</span>
            </button>
            <div className="h-4 w-px bg-[#1A1A1A]" />
            <span className="text-[11px] font-mono text-[#888] uppercase tracking-wider">
              Completed: <strong className="text-[#00FF41] font-mono font-bold">{completedIds.size} / 123</strong>
            </span>
          </div>
        </header>

        {/* Dynamic Workspace Content Panel */}
        <div className="px-8 py-8 max-w-5xl mx-auto">
          {renderWorkspaceContent()}
        </div>
      </main>
    </div>
  );
}
