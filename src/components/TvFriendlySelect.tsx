import React, { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, X } from "lucide-react";
import { isTvBackKeyEvent } from "../lib/smartTv";

export interface TvSelectOption {
  value: string;
  label: string;
  sublabel?: string;
}

interface TvFriendlySelectProps {
  label: string;
  value: string;
  options: TvSelectOption[];
  onChange: (value: string) => void;
  className?: string;
  buttonTitle?: string;
  maxWidthClass?: string;
}

export default function TvFriendlySelect({
  label,
  value,
  options,
  onChange,
  className = "",
  buttonTitle,
  maxWidthClass = "max-w-[230px]"
}: TvFriendlySelectProps) {
  const [open, setOpen] = useState(false);
  const selectedOptionRef = useRef<HTMLButtonElement | null>(null);
  const firstOptionRef = useRef<HTMLButtonElement | null>(null);

  const selected = options.find((opt) => opt.value === value) || options[0];

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Back" || isTvBackKeyEvent(e)) {
        e.preventDefault();
        e.stopPropagation();
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => {
      const target = selectedOptionRef.current || firstOptionRef.current;
      if (target) {
        try {
          target.focus({ preventScroll: false });
        } catch {
          target.focus();
        }
        target.scrollIntoView({ block: "nearest" });
      }
    }, 30);
    return () => window.clearTimeout(timer);
  }, [open, value]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={label}
        title={buttonTitle || label}
        className={`min-h-[44px] ${maxWidthClass} px-3 py-2 rounded-xl bg-[#101826] hover:bg-[#162136] border border-sky-400/40 text-sky-200 text-xs font-bold inline-flex items-center justify-between gap-2 focus:outline-none focus:border-cyan-400 cursor-pointer transition-colors ${className}`}
      >
        <span className="truncate">{selected?.label || label}</span>
        <ChevronDown className="w-4 h-4 text-sky-300 shrink-0" />
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={label}
          className="fixed inset-0 z-[100010] bg-black/80 flex items-center justify-center p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-md max-h-[80vh] bg-[#101826] border border-sky-400/40 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3.5 border-b border-white/10 flex items-center justify-between gap-3 bg-[#0a0f18]">
              <h4 className="text-sm font-bold text-white truncate">
                {options.length > 0 ? `${label} (${options.length})` : label}
              </h4>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={`Close ${label}`}
                className="min-h-[38px] min-w-[38px] rounded-xl bg-white/10 hover:bg-red-600 text-white flex items-center justify-center cursor-pointer transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-2.5 overflow-y-auto space-y-1.5" role="listbox" aria-label={label}>
              {options.map((opt, idx) => {
                const isSelected = opt.value === value;
                return (
                  <button
                    key={opt.value}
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
                      setOpen(false);
                    }}
                    className={`w-full min-h-[46px] px-3.5 py-2.5 rounded-xl text-left flex items-center justify-between gap-3 cursor-pointer transition-colors border focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                      isSelected
                        ? "bg-cyan-500 text-slate-950 border-cyan-400 font-extrabold"
                        : "bg-[#0a0f18] hover:bg-[#162136] text-slate-100 border-white/10 font-semibold"
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="text-sm truncate">{opt.label}</div>
                      {opt.sublabel && (
                        <div className={`text-xs truncate ${isSelected ? "text-slate-900" : "text-slate-400"}`}>
                          {opt.sublabel}
                        </div>
                      )}
                    </div>
                    {isSelected && <Check className="w-4 h-4 shrink-0 stroke-[3]" />}
                  </button>
                );
              })}
            </div>

            {options.length > 7 && (
              <div className="px-4 py-2 border-t border-white/10 bg-[#0a0f18] text-center text-[11px] font-medium text-slate-400">
                Scroll to view all {options.length} options
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
