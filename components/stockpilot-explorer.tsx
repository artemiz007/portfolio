"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ArrowUpRight,
  IconCheck,
  IconDesktop,
  IconMobile,
} from "@/components/icons";
import { SlidingTabs, type SlidingTab } from "@/components/sliding-tabs";
import {
  CAPTURE_META,
  LENSES,
  STATES,
  captureUrl,
  type ExplorerState,
  type LensId,
  type StateId,
  type ViewportId,
} from "@/lib/stockpilot";

const LENS_TABS: readonly SlidingTab[] = LENSES.map((lens) => ({
  id: lens.id,
  label: lens.label,
}));

const STATE_TABS: readonly SlidingTab[] = STATES.map((state) => ({
  id: state.id,
  label: state.label,
}));

const VIEWPORT_TABS: readonly SlidingTab[] = [
  {
    id: "desktop",
    label: CAPTURE_META.desktop.label,
    icon: <IconDesktop className="size-[1.05em] shrink-0" />,
  },
  {
    id: "mobile",
    label: CAPTURE_META.mobile.label,
    icon: <IconMobile className="size-[1.05em] shrink-0" />,
  },
];

function pad(value: number) {
  return String(value).padStart(2, "0");
}

function fallbackPath(stateId: StateId, viewport: ViewportId) {
  return `/captures/stockpilot-${stateId}-${viewport}.png`;
}

function CapturePending({
  state,
  viewport,
  path,
}: {
  state: ExplorerState;
  viewport: ViewportId;
  path: string;
}) {
  const meta = CAPTURE_META[viewport];

  return (
    <div
      role="img"
      aria-label={`Capture pending for ${state.label}, ${meta.label.toLowerCase()} view`}
      className="flex flex-col justify-between rounded-2xl border border-dashed border-ink/25 bg-white/40 p-5 backdrop-blur-md sm:p-6"
      style={{ aspectRatio: `${meta.width} / ${meta.height}` }}
    >
      <div>
        <p className="eyebrow text-accent">Capture pending</p>
        <p className="mt-3 font-serif text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.05] tracking-[-0.02em] text-ink">
          {state.label}
        </p>
      </div>
      <div>
        <p className="max-w-[40ch] text-sm leading-relaxed text-muted">
          No real capture exists for this state and view yet. No stand-in image
          is shown.
        </p>
        <code className="mt-3 block break-all font-mono text-[0.7rem] leading-relaxed text-ink-soft">
          {path}
        </code>
      </div>
    </div>
  );
}

export function StockPilotExplorer() {
  const [lensId, setLensId] = useState<LensId>("brand");
  const [stateId, setStateId] = useState<StateId>("storefront");
  const [viewport, setViewport] = useState<ViewportId>("desktop");
  const [failedKey, setFailedKey] = useState<string | null>(null);

  const lens = LENSES.find((item) => item.id === lensId) ?? LENSES[0];
  const activeState = STATES.find((item) => item.id === stateId) ?? STATES[0];
  const stateNumber = STATES.findIndex((item) => item.id === activeState.id);
  const meta = CAPTURE_META[viewport];

  const frameKey = `${activeState.id}-${viewport}`;
  const rawPath = activeState.capture[viewport];
  const src = captureUrl(rawPath);
  const pending = !src || failedKey === frameKey;

  function handleLensChange(nextId: string) {
    const nextLens = LENSES.find((item) => item.id === nextId);
    if (!nextLens) return;

    setLensId(nextLens.id);
    setStateId(nextLens.defaultState);
  }

  function handleStateChange(nextId: string) {
    const nextState = STATES.find((item) => item.id === nextId);
    if (nextState) setStateId(nextState.id);
  }

  function handleViewportChange(nextId: string) {
    if (nextId === "desktop" || nextId === "mobile") setViewport(nextId);
  }

  return (
    <section
      aria-label="StockPilot AI product explorer"
      className="glass overflow-hidden rounded-[2rem]"
    >
      <div className="border-b border-ink/10 p-5 sm:p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <SlidingTabs
            tabs={LENS_TABS}
            value={lensId}
            onChange={handleLensChange}
            label="Choose a lens"
            variant="underline"
            className="md:max-w-[22rem]"
          />

          <div className="flex items-center gap-3">
            <span className="eyebrow hidden sm:inline">Viewport</span>
            <SlidingTabs
              tabs={VIEWPORT_TABS}
              value={viewport}
              onChange={handleViewportChange}
              label="Choose a viewport"
              variant="pill"
            />
          </div>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-x-6">
          <div className="min-w-0 lg:col-span-7">
            <p className="eyebrow text-accent">{lens.kicker}</p>
            <h3 className="mt-3 max-w-[22ch] font-serif text-[clamp(2rem,3.3vw,2.9rem)] leading-[1.02] tracking-[-0.025em] text-ink">
              {lens.title}
            </h3>
            <p className="mt-4 max-w-[60ch] text-[0.98rem] leading-[1.7] text-muted">
              {lens.summary}
            </p>
          </div>

          <ul className="grid min-w-0 grid-cols-1 content-start gap-2.5 lg:col-span-5 lg:border-l lg:border-ink/10 lg:pl-6">
            {lens.points.map((point) => (
              <li
                key={point}
                className="flex gap-2.5 text-sm leading-relaxed text-ink-soft"
              >
                <IconCheck className="mt-0.5 text-accent" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-b border-ink/10 px-5 py-4 sm:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <p className="eyebrow shrink-0">Product state</p>
          <SlidingTabs
            tabs={STATE_TABS}
            value={stateId}
            onChange={handleStateChange}
            label="Choose a product state"
            variant="pill"
          />
        </div>
      </div>

      <div className="bg-white/25 px-4 py-5 sm:px-8 sm:py-8">
        <div className="mb-4 flex items-center justify-between gap-4">
          <p className="eyebrow flex flex-wrap items-center gap-x-2 gap-y-1 text-ink-soft">
            <span
              aria-hidden="true"
              className={`size-1.5 rounded-full ${
                pending ? "bg-muted" : "bg-accent"
              }`}
            />
            {pending ? "Capture pending" : "Live capture"}
            <span className="text-muted">/ {activeState.caption}</span>
          </p>
          <p className="hidden shrink-0 font-mono text-[0.68rem] tabular-nums text-muted sm:block">
            {pad(stateNumber + 1)} / {pad(STATES.length)}{" "}
            <span aria-hidden="true">·</span> {meta.dimensions}
          </p>
        </div>

        <div className="flex justify-center">
          <div
            key={frameKey}
            className={`capture-enter w-full ${
              viewport === "desktop" ? "max-w-[1000px]" : "max-w-[292px]"
            }`}
          >
            {pending || !src ? (
              <CapturePending
                state={activeState}
                viewport={viewport}
                path={rawPath ?? fallbackPath(activeState.id, viewport)}
              />
            ) : (
              <figure
                className={
                  viewport === "desktop"
                    ? "overflow-hidden rounded-[4px] border border-ink/15 bg-ink shadow-[0_24px_60px_-30px_rgba(23,32,29,0.45)]"
                    : "mx-auto rounded-[2.25rem] border border-ink bg-ink p-[6px] shadow-[0_24px_60px_-30px_rgba(23,32,29,0.5)]"
                }
              >
                <div
                  className={
                    viewport === "mobile"
                      ? "overflow-hidden rounded-[1.8rem] bg-ink"
                      : undefined
                  }
                >
                  <Image
                    src={src}
                    alt={activeState.alt[viewport]}
                    width={meta.width}
                    height={meta.height}
                    sizes={
                      viewport === "desktop"
                        ? "(min-width: 1024px) 860px, 92vw"
                        : "(min-width: 640px) 292px, 80vw"
                    }
                    className="block h-auto w-full"
                    onError={() => setFailedKey(frameKey)}
                  />
                </div>
              </figure>
            )}
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {activeState.label} in {meta.label.toLowerCase()} view.
          {pending ? " Capture pending." : ""}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 border-t border-ink/10 p-5 sm:p-8 lg:grid-cols-12 lg:items-end lg:gap-x-6">
        <div className="lg:col-span-5">
          <p className="eyebrow tabular-nums">
            State {pad(stateNumber + 1)}
          </p>
          <h4 className="mt-2 font-serif text-[1.8rem] leading-[1.05] tracking-[-0.02em] text-ink">
            {activeState.title}
          </h4>
        </div>

        <p className="max-w-[62ch] text-sm leading-[1.7] text-muted lg:col-span-5">
          {activeState.note}
        </p>

        <div className="lg:col-span-2 lg:text-right">
          <a
            href={activeState.url}
            target="_blank"
            rel="noopener noreferrer"
            className="link-arrow inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ink underline decoration-accent/50 underline-offset-4"
          >
            Open page
            <ArrowUpRight className="link-arrow-icon size-[1.05em] shrink-0" />
          </a>
        </div>
      </div>
    </section>
  );
}
