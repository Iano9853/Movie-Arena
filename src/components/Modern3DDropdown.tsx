import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, Check, Search, X } from "lucide-react";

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
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent | TouchEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        setFilterQuery("");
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
  }, [isOpen]);

  // Focus search when opened
  useEffect(() => {
    if (isOpen && searchable) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 50);
    }
  }, [isOpen, searchable]);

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

  return (
    <div ref={dropdownRef} className={`relative flex-1 min-w-[160px] sm:min-w-[200px] ${className}`} id={id}>
      {/* Trigger Button with clean cinema aesthetic */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between gap-2.5 bg-[#0e111a] hover:bg-[#131724] border border-white/10 hover:border-amber-500/40 focus:border-amber-500/50 rounded-xl px-3 sm:px-3.5 py-2 sm:py-2.5 text-left transition-all duration-200 cursor-pointer shadow-sm"
      >
        <div className="flex items-center space-x-2.5 min-w-0 flex-1">
          {triggerIcon && (
            <div className="shrink-0 text-amber-400">
              {triggerIcon}
            </div>
          )}
          <div className="flex flex-col min-w-0 flex-1">
            <span className="text-[9px] uppercase font-mono font-bold tracking-wider leading-none mb-1 text-zinc-400">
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
                <span className="hidden sm:inline-block text-[9px] bg-white/5 text-zinc-400 border border-white/5 px-1.5 py-0.2 rounded font-mono shrink-0">
                  {selectedOption.badge}
                </span>
              )}
            </div>
          </div>
        </div>

        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="shrink-0 w-6 h-6 rounded-lg bg-white/5 flex items-center justify-center text-zinc-400"
        >
          <ChevronDown className="w-3.5 h-3.5" />
        </motion.div>
      </motion.button>

      {/* Floating Dropdown Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className={`absolute top-full mt-2 z-[9999] w-[calc(100vw-32px)] sm:w-[320px] max-w-[340px] bg-[#0c0e16] border border-white/10 rounded-2xl p-2.5 shadow-2xl shadow-black/80 ${
              align === "right" ? "right-0" : align === "center" ? "left-1/2 -translate-x-1/2" : "left-0"
            }`}
          >
            {/* Header / Search bar */}
            {searchable && (
              <div className="relative mb-2 pb-2 border-b border-white/10">
                <div className="relative flex items-center">
                  <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 pointer-events-none" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={filterQuery}
                    onChange={(e) => setFilterQuery(e.target.value)}
                    placeholder="Search options..."
                    className="w-full bg-[#141722] text-white text-xs font-medium pl-8 pr-7 py-1.5 rounded-lg border border-white/10 focus:border-amber-500/50 focus:outline-none placeholder-zinc-500 font-sans"
                  />
                  {filterQuery && (
                    <button
                      type="button"
                      onClick={() => setFilterQuery("")}
                      className="absolute right-2 text-zinc-400 hover:text-white p-1 cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Options List */}
            <div className="max-h-[300px] overflow-y-auto space-y-1 pr-1 custom-scrollbar">
              {filteredOptions.length === 0 ? (
                <div className="text-center py-5 text-zinc-500 text-xs font-sans">
                  No options found
                </div>
              ) : (
                filteredOptions.map((opt, idx) => {
                  const isSelected = opt.value === value;
                  const showCategoryHeader = opt.category && (idx === 0 || filteredOptions[idx - 1].category !== opt.category);
                  return (
                    <React.Fragment key={opt.value}>
                      {showCategoryHeader && (
                        <div className="pt-2.5 pb-1 px-2.5 text-[9px] font-mono uppercase font-bold tracking-wider text-amber-400/70 border-t border-white/5 first:border-t-0 first:pt-1">
                          {opt.category}
                        </div>
                      )}
                      <button
                        type="button"
                      onClick={() => {
                        onChange(opt.value);
                        setIsOpen(false);
                        setFilterQuery("");
                      }}
                      className={`w-full flex items-center justify-between gap-2.5 px-3 py-2 rounded-lg text-left transition-colors cursor-pointer select-none ${
                        isSelected
                          ? "bg-amber-500/15 text-amber-300 border border-amber-500/30"
                          : "hover:bg-white/5 text-zinc-300 hover:text-white border border-transparent"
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
                                className={`text-[9px] px-1.5 py-0.2 rounded font-mono shrink-0 ${
                                  isSelected ? "bg-amber-500/30 text-amber-200" : "bg-white/5 text-zinc-400"
                                }`}
                              >
                                {opt.badge}
                              </span>
                            )}
                          </div>
                          {opt.description && (
                            <span
                              className={`text-[10px] truncate ${
                                isSelected ? "text-amber-300/70" : "text-zinc-500"
                              }`}
                            >
                              {opt.description}
                            </span>
                          )}
                        </div>
                      </div>

                      {isSelected && (
                        <Check className="w-3.5 h-3.5 text-amber-400 shrink-0 stroke-[2.5]" />
                      )}
                    </button>
                  </React.Fragment>
                );
                })
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Modern3DDropdown;
