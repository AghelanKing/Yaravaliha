"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { useState, type FormEvent } from "react";

type ExpandingSearchDockProps = {
  onSearch?: (query: string) => void;
  placeholder?: string;
};

export function ExpandingSearchDock({
  onSearch,
  placeholder = "جست‌وجوی محصولات...",
}: ExpandingSearchDockProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [query, setQuery] = useState("");

  const handleCollapse = () => {
    setIsExpanded(false);
    setQuery("");
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedQuery = query.trim();

    if (!trimmedQuery) return;

    onSearch?.(trimmedQuery);
    setIsExpanded(false);
    setQuery("");
  };

  return (
    <div className="relative" dir="rtl">
      <AnimatePresence mode="wait">
        {!isExpanded ? (
          <motion.button
            key="icon"
            type="button"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsExpanded(true)}
            aria-label="باز کردن جست‌وجو"
            className="flex size-9 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-secondary"
          >
            <Search className="size-5" />
          </motion.button>
        ) : (
          <motion.form
            key="input"
            initial={{ width: 48, opacity: 0 }}
            animate={{ width: 320, opacity: 1 }}
            exit={{ width: 48, opacity: 0 }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 30,
            }}
            onSubmit={handleSubmit}
            style={{ maxWidth: "calc(100vw - 2rem)" }}
            className="relative"
          >
            <div className="flex h-11 items-center gap-2 overflow-hidden rounded-xl border border-border bg-background/95 px-3 shadow-lg backdrop-blur-xl">
              <Search className="size-4 shrink-0 text-muted-foreground" />

              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={placeholder}
                autoFocus
                dir="rtl"
                className="h-full min-w-0 flex-1 bg-transparent text-right text-sm outline-none placeholder:text-muted-foreground"
              />

              <button
                type="submit"
                disabled={!query.trim()}
                aria-label="جست‌وجو"
                className="flex size-8 shrink-0 items-center justify-center rounded-lg text-primary transition-colors hover:bg-secondary disabled:opacity-40"
              ></button>

              <button
                type="button"
                onClick={handleCollapse}
                aria-label="بستن جست‌وجو"
                className="flex size-8 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
