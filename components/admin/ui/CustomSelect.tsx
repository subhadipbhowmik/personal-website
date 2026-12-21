"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, ChevronDown } from "lucide-react";

export interface CustomSelectOption {
  value: string;
  label: string;
  icon?: React.ReactNode;
  description?: string;
  badge?: string;
}

interface CustomSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: (CustomSelectOption | string)[];
  placeholder?: string;
  className?: string;
  buttonClassName?: string;
  dropdownClassName?: string;
  ariaLabel?: string;
  searchable?: boolean;
  align?: "left" | "right" | "auto";
  disabled?: boolean;
}

interface DropdownPosition {
  top: number;
  left: number;
  width: number;
  maxHeight: number;
  openUpwards: boolean;
}

export function CustomSelect({
  value,
  onChange,
  options,
  placeholder = "Select...",
  className = "",
  buttonClassName = "",
  dropdownClassName = "",
  ariaLabel,
  searchable = false,
  align = "auto",
  disabled = false,
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [position, setPosition] = useState<DropdownPosition | null>(null);

  const buttonRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const normalizedOptions: CustomSelectOption[] = options.map((opt) =>
    typeof opt === "string" ? { value: opt, label: opt } : opt
  );

  const selectedOption = normalizedOptions.find((o) => o.value === value);

  const calculatePosition = useCallback(() => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const padding = 12;
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    const minW = Math.max(rect.width, 200);
    const dropdownWidth = Math.min(
      Math.max(minW, 200),
      Math.min(360, viewportWidth - padding * 2)
    );

    const spaceBelow = viewportHeight - rect.bottom;
    const spaceAbove = rect.top;
    const estimatedHeight = 250;
    const openUpwards = spaceBelow < estimatedHeight && spaceAbove > spaceBelow;

    const availableHeight = openUpwards
      ? spaceAbove - padding - 8
      : spaceBelow - padding - 8;
    const maxHeight = Math.max(140, Math.min(310, availableHeight));

    let left = rect.left;
    const wouldOverflowRight = rect.left + dropdownWidth > viewportWidth - padding;
    const isNearRightEdge = rect.right > viewportWidth - 180;

    if (
      align === "right" ||
      (align !== "left" && (wouldOverflowRight || isNearRightEdge))
    ) {
      left = rect.right - dropdownWidth;
    }

    if (left + dropdownWidth > viewportWidth - padding) {
      left = viewportWidth - dropdownWidth - padding;
    }
    if (left < padding) {
      left = padding;
    }

    const top = openUpwards ? rect.top - 6 : rect.bottom + 6;
    setPosition({ top, left, width: dropdownWidth, maxHeight, openUpwards });
  }, [align]);

  const handleToggle = () => {
    if (disabled) return;
    if (!open) {
      calculatePosition();
      setOpen(true);
    } else {
      setOpen(false);
      setSearch("");
    }
  };

  useEffect(() => {
    if (!open) return;

    function handleScrollOrResize() {
      if (!buttonRef.current) return;
      const rect = buttonRef.current.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) {
        setOpen(false);
        return;
      }
      calculatePosition();
    }

    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;
      if (
        buttonRef.current &&
        !buttonRef.current.contains(target) &&
        dropdownRef.current &&
        !dropdownRef.current.contains(target)
      ) {
        setOpen(false);
        setSearch("");
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        setSearch("");
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("scroll", handleScrollOrResize, true);
    window.addEventListener("resize", handleScrollOrResize);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("scroll", handleScrollOrResize, true);
      window.removeEventListener("resize", handleScrollOrResize);
    };
  }, [open, calculatePosition]);

  useEffect(() => {
    if (open && searchable && searchInputRef.current) {
      const timer = setTimeout(() => {
        searchInputRef.current?.focus();
      }, 40);
      return () => clearTimeout(timer);
    }
  }, [open, searchable]);

  const displayedOptions =
    searchable && search.trim()
      ? normalizedOptions.filter(
          (opt) =>
            opt.label.toLowerCase().includes(search.toLowerCase()) ||
            opt.value.toLowerCase().includes(search.toLowerCase()) ||
            (opt.description &&
              opt.description.toLowerCase().includes(search.toLowerCase()))
        )
      : normalizedOptions;

  const dropdownPortal =
    open && position && typeof document !== "undefined"
      ? createPortal(
          <div
            ref={dropdownRef}
            style={{
              position: "fixed",
              top: `${position.top}px`,
              left: `${position.left}px`,
              width: `${position.width}px`,
              maxHeight: `${position.maxHeight}px`,
              transform: position.openUpwards ? "translateY(-100%)" : undefined,
              zIndex: 99999,
            }}
            className={`flex flex-col overflow-hidden rounded-2xl border border-light-outline bg-light-surface/98 p-1.5 shadow-2xl backdrop-blur-md focus:outline-none dark:border-dark-outline dark:bg-dark-surface-elevated/98 ${dropdownClassName}`}
          >
            {searchable && (
              <div className="p-1 mb-1 border-b border-light-outline dark:border-dark-outline shrink-0">
                <input
                  ref={searchInputRef}
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search..."
                  className="w-full rounded-xl border border-light-outline bg-light-surface-secondary px-3 py-1.5 text-xs text-light-on-surface placeholder:text-light-on-surface-muted focus:border-light-primary focus:outline-none dark:border-dark-outline dark:bg-dark-surface dark:text-dark-on-surface"
                  onClick={(e) => e.stopPropagation()}
                />
              </div>
            )}

            <div className="overflow-y-auto flex-1 overscroll-contain space-y-0.5">
              {displayedOptions.length === 0 ? (
                <div className="py-4 px-2 text-center text-xs text-light-on-surface-muted">
                  No matching options
                </div>
              ) : (
                displayedOptions.map((opt) => {
                  const isSelected = opt.value === value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        onChange(opt.value);
                        setOpen(false);
                        setSearch("");
                      }}
                      className={`cursor-pointer flex w-full items-center justify-between gap-2.5 rounded-xl px-3 py-2 text-left text-xs transition-colors ${
                        isSelected
                          ? "bg-accent-soft font-semibold text-light-primary dark:bg-dark-surface dark:text-dark-primary"
                          : "text-light-on-surface hover:bg-light-surface-secondary dark:text-dark-on-surface dark:hover:bg-dark-surface/60"
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0 flex-1">
                        {opt.icon && (
                          <span className="shrink-0 flex items-center justify-center">
                            {opt.icon}
                          </span>
                        )}
                        <div className="flex flex-col min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="truncate">{opt.label}</span>
                            {opt.badge && (
                              <span className="shrink-0 rounded-full bg-warm-amber-soft px-1.5 py-0.5 text-[10px] font-semibold text-warm-amber">
                                {opt.badge}
                              </span>
                            )}
                          </div>
                          {opt.description && (
                            <span className="text-[11px] text-light-on-surface-muted truncate mt-0.5">
                              {opt.description}
                            </span>
                          )}
                        </div>
                      </div>
                      {isSelected && (
                        <Check className="h-3.5 w-3.5 text-light-primary dark:text-dark-primary shrink-0" />
                      )}
                    </button>
                  );
                })
              )}
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <div className={`relative inline-block text-left ${className}`}>
      <button
        ref={buttonRef}
        type="button"
        disabled={disabled}
        aria-label={ariaLabel || placeholder}
        aria-expanded={open}
        onClick={handleToggle}
        className={`cursor-pointer inline-flex w-full items-center justify-between gap-2 rounded-xl border border-light-outline bg-light-surface-secondary py-2 pl-3.5 pr-3 text-body-sm font-medium text-light-on-surface hover:border-light-primary/60 focus:border-light-primary focus:outline-none transition-colors disabled:opacity-50 dark:border-dark-outline dark:bg-dark-surface dark:text-dark-on-surface dark:hover:border-dark-primary/60 ${buttonClassName}`}
      >
        <div className="flex items-center gap-2 min-w-0 truncate">
          {selectedOption?.icon && (
            <span className="shrink-0 flex items-center justify-center">
              {selectedOption.icon}
            </span>
          )}
          <span className="truncate">
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </div>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-light-on-surface-muted transition-transform duration-200 ${
            open ? "rotate-180 text-light-primary dark:text-dark-primary" : ""
          }`}
        />
      </button>

      {dropdownPortal}
    </div>
  );
}
