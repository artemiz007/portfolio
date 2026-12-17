"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

export type SlidingTab = {
  id: string;
  label: string;
  icon?: ReactNode;
};

type SlidingTabsProps = {
  tabs: readonly SlidingTab[];
  value: string;
  onChange: (id: string) => void;
  label: string;
  variant?: "underline" | "pill";
  className?: string;
};

type IndicatorBox = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export function SlidingTabs({
  tabs,
  value,
  onChange,
  label,
  variant = "underline",
  className = "",
}: SlidingTabsProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef(new Map<string, HTMLButtonElement>());
  const [box, setBox] = useState<IndicatorBox | null>(null);
  const isPill = variant === "pill";

  const measure = useCallback(() => {
    const root = rootRef.current;
    const active = buttonRefs.current.get(value);
    if (!root || !active) return;

    const rootRect = root.getBoundingClientRect();
    const activeRect = active.getBoundingClientRect();

    setBox({
      x: activeRect.left - rootRect.left,
      y: activeRect.top - rootRect.top,
      width: activeRect.width,
      height: activeRect.height,
    });
  }, [value]);

  useLayoutEffect(() => {
    measure();
  }, [measure, tabs]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const observer = new ResizeObserver(measure);
    observer.observe(root);
    window.addEventListener("resize", measure);

    let cancelled = false;
    document.fonts?.ready
      .then(() => {
        if (!cancelled) measure();
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  const inset = isPill ? 4 : 0;
  const indicatorStyle = box
    ? {
        width: isPill ? Math.max(0, box.width - inset * 2) : box.width,
        height: isPill ? Math.max(0, box.height - inset * 2) : 2,
        transform: `translate3d(${box.x + inset}px, ${
          box.y + (isPill ? inset : box.height - 2)
        }px, 0)`,
        opacity: 1,
      }
    : { opacity: 0 };

  return (
    <div
      ref={rootRef}
      role="group"
      aria-label={label}
      className={`relative ${
        isPill
          ? "inline-flex max-w-full flex-wrap items-center gap-0.5 rounded-full border border-white/70 bg-white/40 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),inset_0_0_0_1px_rgba(23,32,29,0.04)] backdrop-blur-xl"
          : "flex w-full flex-wrap items-center gap-x-6 border-b border-ink/15"
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-0 top-0 z-0 transition-[transform,opacity] duration-[360ms] ease-swiss will-change-transform ${
          isPill
            ? "rounded-full bg-[linear-gradient(180deg,#1b866c,#0d5c49_55%,#084333)] shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_6px_14px_-6px_rgba(13,92,73,0.65)]"
            : "rounded-full bg-accent"
        } ${box ? "opacity-100" : "opacity-0"}`}
        style={indicatorStyle}
      />

      {tabs.map((tab) => {
        const active = tab.id === value;

        return (
          <button
            key={tab.id}
            ref={(node) => {
              if (node) buttonRefs.current.set(tab.id, node);
              else buttonRefs.current.delete(tab.id);
            }}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(tab.id)}
            className={`relative z-10 inline-flex min-h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
              isPill ? "px-3.5 sm:px-4" : "px-0.5 pb-2.5 pt-2"
            } ${
              active
                ? isPill
                  ? "text-accent-ink"
                  : "text-ink"
                : "text-muted hover:text-ink"
            }`}
          >
            {tab.icon ? (
              <span aria-hidden="true" className="inline-flex">
                {tab.icon}
              </span>
            ) : null}
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
