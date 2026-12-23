import React, { useState, useRef, useEffect, useCallback } from "react";
import { ChevronDown, Check, Search, X } from "lucide-react";
import { isSmartTvBrowser, isTvModeRequestedInUrl, isTvBackKeyEvent } from "../lib/smartTv";

export interface DropdownOption {
  value: string;
  label: string;
  icon?: string | React.ReactNode;
  category?: string;
  badge?: string;
  description?: string;
  color?: string;
}

interface Modern3DDropdownProps {
  id?: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: DropdownOption[];
  triggerIcon?: React.ReactNode;
  theme?: "cyan" | "amber" | "pink" | "purple" | "emerald" | "blue" | "rose" | "gold" | "slate";
  placeholder?: string;
  searchable?: boolean;
  align?: "left" | "right" | "center";
  className?: string;
}

export const Modern3DDropdown: React.FC<Modern3DDropdownProps> = ({
  id,
  label,
  value,
  onChange,
  options,
  triggerIcon,
  placeholder = "Select an option...",
  searchable = true,
  align = "left",
  className = ""
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [filterQuery, setFilterQuery] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const selectedOptionRef = useRef<HTMLButtonElement | null>(null);
  const firstOptionRef = useRef<HTMLButtonElement | null>(null);

  const isTvEnv =
    typeof window !== "undefined" && (isSmartTvBrowser() || isTvModeRequestedInUrl());

  const closeDropdown = useCallback((restoreFocus = false) => {
    setIsOpen(false);
    setFilterQuery("");
    if (restoreFocus) {
      window.setTimeout(() => triggerRef.current?.focus(), 20);
    }
  }, []);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent | TouchEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        closeDropdown(false);
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("touchstart", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [isOpen, closeDropdown]);

  // Close on Escape / TV Back key (Tizen 10009, webOS 461, BrowserBack, Backspace outside input)
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Back" || isTvBackKeyEvent(e)) {
        e.preventDefault();
        e.stopPropagation();
        closeDropdown(true);
      }
    };
    window.addEventListener("keydown", handleKeyDown, true);
    return () => window.removeEventListener("keydown", handleKeyDown, true);
  }, [isOpen, closeDropdown]);

  // On TV, focus the selected option instead of the search box so the on-screen keyboard does not cover options
  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => {
      if (isTvEnv) {
        const optionTarget = selectedOptionRef.current || firstOptionRef.current;
        if (optionTarget) {
          optionTarget.focus();
          optionTarget.scrollIntoView({ block: "nearest" });
        }
      } else if (searchable && window.innerWidth >= 640) {
        searchInputRef.current?.focus();
      }
    }, 50);
    return () => window.clearTimeout(timer);
  }, [isOpen, searchable, isTvEnv]);

  const selectedOption = options.find((opt) => opt.value === value) || {
    value,
    label: placeholder,
    icon: "🎬"
  };

  const filteredOptions = options.filter(
    (opt) =>
      opt.label.toLowerCase().includes(filterQuery.toLowerCase()) ||
      (opt.category && opt.category.toLowerCase().includes(filterQuery.toLowerCase())) ||
      (opt.description && opt.description.toLowerCase().includes(filterQuery.toLowerCase()))
  );

  const desktopAlignClass =
    align === "right"
      ? "sm:left-auto sm:right-0 sm:translate-x-0"
      : align === "center"
        ? "sm:left-1/2 sm:right-auto sm:-translate-x-1/2"
        : "sm:left-0 sm:right-auto sm:translate-x-0";

  return (
    <div ref={dropdownRef} className={`relative flex-1 min-w-0 sm:min-w-[200px] ${className}`} id={id}>
      {/* Trigger Button with clean cinema aesthetic */}
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => (isOpen ? closeDropdown(false) : setIsOpen(true))}
        className="w-full flex items-center justify-between gap-2.5 bg-[#101826] hover:bg-[#152033] border border-white/10 hover:border-cyan-400/50 focus:border-cyan-400 rounded-xl px-3 sm:px-3.5 py-2 sm:py-2.5 text-left transition-colors duration-150 cursor-pointer"
      >
        <div className="flex items-center space-x-2.5 min-w-0 flex-1">
          {triggerIcon && (
            <div className="shrink-0 text-cyan-400">
              {triggerIcon}
            </div>
          )}
          <div className="flex flex-col min-w-0 flex-1">
            <span className="text-[10px] font-medium leading-none mb-1 text-slate-400">
              {label}
            </span>
            <div className="flex items-center space-x-1.5 truncate">
              {typeof selectedOption.icon === "string" ? (
                <span className="text-sm shrink-0">{selectedOption.icon}</span>
              ) : (
                selectedOption.icon
              )}
              <span className="text-xs sm:text-sm font-semibold text-white truncate font-sans">
                {selectedOption.label}
              </span>
              {selectedOption.badge && (
                <span className="hidden sm:inline-block text-[10px] text-sky-400 font-mono shrink-0">
                  · {selectedOption.badge}
                </span>
              )}
            </div>
          </div>
        </div>

        <div
          className={`shrink-0 w-6 h-6 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 transition-transform duration-150 ${isOpen ? "rotate-180 text-cyan-400" : ""}`}
        >
          <ChevronDown className="w-3.5 h-3.5" />
        </div>
      </button>

      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/65 z-[100015] sm:hidden"
          onClick={() => closeDropdown(false)}
          aria-hidden="true"
        />
      )}

      {/* Floating Dropdown Panel: viewport-safe sheet on phones, anchored popover on sm+ */}
      {isOpen && (
        <div
          role="listbox"
          aria-label={label}
          className={`fixed inset-x-3 bottom-20 max-h-[70vh] flex flex-col z-[100020] sm:absolute sm:inset-auto sm:bottom-auto sm:top-full sm:mt-2 sm:max-h-none sm:z-[9999] sm:w-[320px] sm:max-w-[340px] bg-[#101826] border border-white/15 rounded-2xl p-2.5 shadow-2xl shadow-black/80 animate-fadeIn ${desktopAlignClass}`}
        >
          {/* Mobile header with close button */}
          <div className="flex sm:hidden items-center justify-between gap-2 px-1.5 pb-2 mb-2 border-b border-white/10 shrink-0">
            <span className="text-xs font-bold text-white truncate">{label}</span>
            <button
              type="button"
              onClick={() => closeDropdown(true)}
              aria-label={`Close ${label}`}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 shrink-0 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Header / Search bar */}
          {searchable && (
            <div className="relative mb-2 pb-2 border-b border-white/10 shrink-0">
              <div className="relative flex items-center">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 pointer-events-none" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={filterQuery}
                  onChange={(e) => setFilterQuery(e.target.value)}
                  placeholder="Search options..."
                  className="w-full bg-[#0a0f18] text-white text-xs font-medium pl-8 pr-7 py-2 rounded-lg border border-white/10 focus:border-cyan-400 focus:outline-none placeholder-slate-500 font-sans"
                />
                {filterQuery && (
                  <button
                    type="button"
                    onClick={() => setFilterQuery("")}
                    className="absolute right-2 text-slate-400 hover:text-white p-1 cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Options List */}
          <div className="overflow-y-auto flex-1 min-h-0 max-h-[52vh] sm:max-h-[300px] space-y-1 pr-1 custom-scrollbar">
            {filteredOptions.length === 0 ? (
              <div className="text-center py-5 text-slate-500 text-xs font-sans">
                No options found
              </div>
            ) : (
              filteredOptions.map((opt, idx) => {
                const isSelected = opt.value === value;
                const showCategoryHeader = opt.category && (idx === 0 || filteredOptions[idx - 1].category !== opt.category);
                return (
                  <React.Fragment key={opt.value}>
                    {showCategoryHeader && (
                      <div className="pt-2.5 pb-1 px-2.5 text-[10px] font-mono font-semibold uppercase tracking-wider text-cyan-400/80 border-t border-white/5 first:border-t-0 first:pt-1">
                        {opt.category}
                      </div>
                    )}
                    <button
                      ref={(el) => {
                        if (isSelected) selectedOptionRef.current = el;
                        if (idx === 0) firstOptionRef.current = el;
                      }}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      data-tv-autofocus={isSelected ? "true" : undefined}
                      onClick={() => {
                        onChange(opt.value);
                        closeDropdown(true);
                      }}
                      className={`w-full flex items-center justify-between gap-2.5 px-3 py-2 rounded-lg text-left transition-colors cursor-pointer select-none focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                        isSelected
                          ? "bg-cyan-500/15 text-cyan-300 border border-cyan-400/40"
                          : "hover:bg-white/5 text-slate-300 hover:text-white border border-transparent"
                      }`}
                    >
                      <div className="flex items-center space-x-2.5 min-w-0 flex-1">
                        {typeof opt.icon === "string" ? (
                          <span className="text-base shrink-0">{opt.icon}</span>
                        ) : opt.icon ? (
                          <div className="shrink-0">{opt.icon}</div>
                        ) : null}
                        <div className="flex flex-col min-w-0 flex-1">
                          <div className="flex items-center space-x-1.5">
                            <span className="text-xs font-medium truncate font-sans leading-snug">
                              {opt.label}
                            </span>
                            {opt.badge && (
                              <span
                                className={`text-[10px] font-mono shrink-0 ${
                                  isSelected ? "text-sky-300" : "text-slate-400"
                                }`}
                              >
                                · {opt.badge}
                              </span>
                            )}
                          </div>
                          {opt.description && (
                            <span
                              className={`text-[10px] truncate ${
                                isSelected ? "text-cyan-300/80" : "text-slate-500"
                              }`}
                            >
                              {opt.description}
                            </span>
                          )}
                        </div>
                      </div>

                      {isSelected && (
                        <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0 stroke-[2.5]" />
                      )}
                    </button>
                  </React.Fragment>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Modern3DDropdown;
