import { ArrowUpRight } from "@/components/icons";

const FOOTER_LINKS = [
  { href: "#work", label: "Work" },
  { href: "#origin", label: "Origin" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
] as const;

export function SiteFooter() {
  return (
    <footer className="px-3 pb-3 text-stone sm:px-5 sm:pb-5">
      <div className="mx-auto w-full max-w-[1440px] rounded-[2rem] border border-white/10 bg-[linear-gradient(160deg,rgba(37,48,44,0.95),rgba(14,21,19,0.97))] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_24px_60px_-30px_rgba(14,21,19,0.7)] backdrop-blur-2xl">
        <div className="shell py-14 lg:py-20">
        <div className="grid grid-cols-4 gap-x-4 gap-y-10 md:grid-cols-8 lg:grid-cols-12 lg:gap-x-6">
          <div className="col-span-4 md:col-span-4 lg:col-span-7">
            <a
              href="#top"
              aria-label="Gokul Nandakumar, back to top"
              className="inline-flex min-h-11 items-center gap-3"
            >
              <span
                aria-hidden="true"
                className="grid size-9 place-items-center rounded-[0.7rem] bg-[linear-gradient(160deg,#fbf8f2,#e2dccf)] pb-0.5 font-serif text-[1.45rem] leading-none text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]"
              >
                G
              </span>
              <span className="font-serif text-2xl tracking-[-0.015em]">
                Gokul Nandakumar
              </span>
            </a>
            <p className="mt-5 max-w-[18ch] font-serif text-[clamp(1.9rem,3.2vw,3rem)] leading-[1.06] tracking-[-0.02em]">
              Clear interfaces for work that cannot wait.
            </p>
          </div>

          <div className="col-span-2 md:col-span-2 lg:col-span-2">
            <p className="font-mono text-[0.64rem] uppercase tracking-[0.16em] text-stone/60">
              Sections
            </p>
            <ul className="mt-2">
              {FOOTER_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-11 items-center text-sm text-stone/80 underline-offset-4 hover:text-stone hover:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-2 lg:col-span-3">
            <p className="font-mono text-[0.64rem] uppercase tracking-[0.16em] text-stone/60">
              Elsewhere
            </p>
            <ul className="mt-2">
              <li>
                <a
                  href="mailto:gokulnandan007@gmail.com"
                  className="inline-flex min-h-11 items-center text-sm text-stone/80 underline-offset-4 hover:text-stone hover:underline"
                >
                  Email
                </a>
              </li>
              <li>
                <a
                  href="https://stockpilotai.trade"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 text-sm text-stone/80 underline-offset-4 hover:text-stone hover:underline"
                >
                  StockPilot AI
                  <ArrowUpRight className="size-[1.05em] shrink-0" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-stone/15 pt-6 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-stone/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Gokul Nandakumar</p>
          <p>
            Dubai, UAE <span aria-hidden="true">·</span>{" "}
            <span className="tabular-nums">UTC+4</span>
          </p>
        </div>
        </div>
      </div>
    </footer>
  );
}
