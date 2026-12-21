"use client";

import React, { useEffect, useRef, useState } from "react";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from "lucide-react";

interface CustomDatePickerProps {
  value: string; // 'YYYY-MM-DD'
  onChange: (dateStr: string) => void;
  placeholder?: string;
  className?: string;
  ariaLabel?: string;
}

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function parseYmd(val: string): { year: number; month: number; day: number } {
  const match = val.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (match) {
    return {
      year: Number(match[1]),
      month: Number(match[2]) - 1,
      day: Number(match[3]),
    };
  }
  const now = new Date();
  return { year: now.getFullYear(), month: now.getMonth(), day: now.getDate() };
}

export function CustomDatePicker({
  value,
  onChange,
  placeholder = "Select date",
  className = "",
  ariaLabel = "Choose date",
}: CustomDatePickerProps) {
  const parsed = parseYmd(value);
  const [open, setOpen] = useState(false);
  const [viewYear, setViewYear] = useState(parsed.year);
  const [viewMonth, setViewMonth] = useState(parsed.month);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [open]);

  const toggleOpen = () => {
    if (!open) {
      const latest = parseYmd(value);
      setViewYear(latest.year);
      setViewMonth(latest.month);
    }
    setOpen((v) => !v);
  };

  const firstDayOffset = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const cells: Array<{ day: number; current: boolean }> = [];
  const prevMonthDays = new Date(viewYear, viewMonth, 0).getDate();
  for (let i = firstDayOffset - 1; i >= 0; i--) {
    cells.push({ day: prevMonthDays - i, current: false });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ day: d, current: true });
  }
  while (cells.length % 7 !== 0) {
    cells.push({ day: cells.length - (firstDayOffset + daysInMonth) + 1, current: false });
  }

  const formatDisplay = () => {
    if (!value) return placeholder;
    try {
      const d = new Date(parsed.year, parsed.month, parsed.day);
      return new Intl.DateTimeFormat("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }).format(d);
    } catch {
      return value;
    }
  };

  const selectDay = (day: number) => {
    const mm = String(viewMonth + 1).padStart(2, "0");
    const dd = String(day).padStart(2, "0");
    onChange(`${viewYear}-${mm}-${dd}`);
    setOpen(false);
  };

  const setToday = () => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    onChange(`${y}-${m}-${d}`);
    setViewYear(y);
    setViewMonth(now.getMonth());
    setOpen(false);
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        type="button"
        aria-label={ariaLabel}
        onClick={toggleOpen}
        className="w-full inline-flex items-center justify-between gap-2 rounded-xl border border-light-outline bg-light-surface-secondary py-2 px-3.5 text-body-sm font-medium text-light-on-surface hover:border-light-primary/60 focus:border-light-primary focus:outline-none dark:border-dark-outline dark:bg-dark-surface dark:text-dark-on-surface cursor-pointer"
      >
        <span className="truncate tabular-nums">{formatDisplay()}</span>
        <CalendarIcon className="h-4 w-4 shrink-0 text-light-on-surface-muted" />
      </button>

      {open && (
        <div className="absolute right-0 z-50 mt-2 w-72 rounded-2xl border border-light-outline bg-light-surface p-3.5 shadow-2xl dark:border-dark-outline dark:bg-dark-surface-elevated">
          <div className="flex items-center justify-between mb-3">
            <button
              type="button"
              onClick={() => {
                if (viewMonth === 0) {
                  setViewMonth(11);
                  setViewYear((y) => y - 1);
                } else {
                  setViewMonth((m) => m - 1);
                }
              }}
              className="p-1.5 rounded-lg hover:bg-light-surface-secondary dark:hover:bg-dark-surface cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-headline text-sm font-semibold">
              {MONTH_NAMES[viewMonth]} {viewYear}
            </span>
            <button
              type="button"
              onClick={() => {
                if (viewMonth === 11) {
                  setViewMonth(0);
                  setViewYear((y) => y + 1);
                } else {
                  setViewMonth((m) => m + 1);
                }
              }}
              className="p-1.5 rounded-lg hover:bg-light-surface-secondary dark:hover:bg-dark-surface cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 mb-1">
            {WEEKDAYS.map((wd) => (
              <span
                key={wd}
                className="text-center text-[10px] font-semibold uppercase text-light-on-surface-muted py-1"
              >
                {wd}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {cells.map((c, idx) => {
              const isSelected =
                c.current &&
                parsed.year === viewYear &&
                parsed.month === viewMonth &&
                parsed.day === c.day;
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={!c.current}
                  onClick={() => c.current && selectDay(c.day)}
                  className={`h-8 w-8 mx-auto rounded-lg text-xs font-medium tabular-nums transition-colors ${
                    !c.current
                      ? "opacity-25 cursor-default"
                      : isSelected
                        ? "bg-light-primary text-white font-semibold dark:bg-dark-primary dark:text-dark-on-primary cursor-pointer"
                        : "hover:bg-accent-soft text-light-on-surface dark:hover:bg-dark-surface dark:text-dark-on-surface cursor-pointer"
                  }`}
                >
                  {c.day}
                </button>
              );
            })}
          </div>

          <div className="mt-3 pt-2.5 border-t border-light-outline dark:border-dark-outline flex justify-end">
            <button
              type="button"
              onClick={setToday}
              className="text-xs font-semibold text-light-primary hover:underline dark:text-dark-primary cursor-pointer"
            >
              Today
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
