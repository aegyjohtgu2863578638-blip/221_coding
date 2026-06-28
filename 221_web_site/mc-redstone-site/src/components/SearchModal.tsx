"use client";

import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import Fuse from "fuse.js";

interface SearchEntry {
  title: string;
  description: string;
  category: string;
  slug: string;
  url: string;
  difficulty: number;
}

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchEntry[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [allEntries, setAllEntries] = useState<SearchEntry[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const fuse = useMemo(() => {
    return new Fuse(allEntries, {
      keys: ["title", "description"],
      threshold: 0.3,
      includeScore: true,
    });
  }, [allEntries]);

  // Load search index
  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/search-index.json`)
      .then((res) => res.json())
      .then((data: SearchEntry[]) => setAllEntries(data))
      .catch(() => console.error("Failed to load search index"));
  }, []);

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
      setQuery("");
      setResults([]);
      setSelectedIndex(0);
    }
  }, [isOpen]);

  // Search
  useEffect(() => {
    if (query.trim().length < 1) {
      setResults([]);
      setSelectedIndex(0);
      return;
    }
    const searchResults = fuse.search(query).map((r) => r.item);
    setResults(searchResults.slice(0, 10));
    setSelectedIndex(0);
  }, [query, fuse]);

  const handleSelect = useCallback(
    (entry: SearchEntry) => {
      router.push(entry.url);
      onClose();
    },
    [router, onClose]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => Math.min(prev + 1, results.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => Math.max(prev - 1, 0));
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (results[selectedIndex]) {
          handleSelect(results[selectedIndex]);
        }
      } else if (e.key === "Escape") {
        onClose();
      }
    },
    [results, selectedIndex, onClose, handleSelect]
  );

  if (!isOpen) return null;

  const categoryLabel = (cat: string) =>
    cat === "basics" ? "基础红石" : "进阶机械";

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh]">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative mx-4 w-full max-w-xl rounded-lg border border-mc-border bg-mc-darker shadow-2xl">
        {/* Input */}
        <div className="flex items-center gap-3 border-b border-mc-border px-4 py-3">
          <svg
            className="h-5 w-5 shrink-0 text-gray-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="搜索红石攻略..."
            className="w-full bg-transparent text-sm text-gray-200 placeholder-gray-500 outline-none"
          />
          <kbd className="hidden rounded border border-mc-border px-1.5 py-0.5 text-[10px] text-gray-500 sm:inline-block">
            ESC
          </kbd>
        </div>

        {/* Results */}
        <div className="max-h-80 overflow-y-auto">
          {results.length === 0 && query.trim().length > 0 && (
            <div className="px-4 py-8 text-center text-sm text-gray-500">
              未找到相关文章
            </div>
          )}
          {results.length === 0 && query.trim().length === 0 && (
            <div className="px-4 py-8 text-center text-sm text-gray-500">
              输入关键词搜索红石攻略
            </div>
          )}
          {results.map((entry, index) => (
            <button
              key={entry.url}
              onClick={() => handleSelect(entry)}
              onMouseEnter={() => setSelectedIndex(index)}
              className={`flex w-full items-start gap-3 px-4 py-3 text-left transition-colors ${
                index === selectedIndex
                  ? "bg-redstone/20"
                  : "hover:bg-mc-light/50"
              }`}
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-gray-200 truncate">
                    {entry.title}
                  </span>
                  <span className="shrink-0 rounded bg-mc-light px-1.5 py-0.5 text-[10px] text-gray-500">
                    {categoryLabel(entry.category)}
                  </span>
                </div>
                <p className="mt-1 text-xs text-gray-500 truncate">
                  {entry.description}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-mc-border px-4 py-2">
          <div className="flex gap-4 text-[10px] text-gray-600">
            <span className="flex items-center gap-1">
              <kbd className="rounded border border-mc-border px-1">↑↓</kbd> 选择
            </span>
            <span className="flex items-center gap-1">
              <kbd className="rounded border border-mc-border px-1">Enter</kbd> 跳转
            </span>
          </div>
          <span className="text-[10px] text-gray-600">
            {results.length} 个结果
          </span>
        </div>
      </div>
    </div>
  );
}