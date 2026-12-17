import { ArrowUpRight } from "@/components/icons";

const NAV_ITEMS = [
  { href: "#work", label: "Work" },
  { href: "#origin", label: "Origin" },
  { href: "#services", label: "Services" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-4">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-3 focus:text-sm focus:text-stone"
      >
        Skip to content
      </a>

      <div className="glass mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between gap-3 rounded-full px-4 sm:px-6 lg:h-[4.5rem]">
        <a
          href="#top"
          aria-label="Gokul Nandakumar, back to top"
          className="inline-flex min-h-11 min-w-0 items-center gap-2.5 sm:gap-3"
        >
          <span
            aria-hidden="true"
            className="grid size-9 shrink-0 place-items-center rounded-[0.7rem] bg-[linear-gradient(160deg,#2d3733,#0e1513)] pb-0.5 font-serif text-[1.45rem] leading-none text-stone shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_4px_10px_-4px_rgba(23,32,29,0.5)]"
          >
            G
          </span>
          <span className="flex min-w-0 flex-col leading-none">
            <span className="truncate font-serif text-[1.2rem] tracking-[-0.015em] text-ink sm:text-[1.4rem]">
              Gokul Nandakumar
            </span>
            <span className="mt-1 hidden font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted md:block">
              Product designer &amp; web engineer
            </span>
          </span>
        </a>

        <div className="flex items-center gap-7">
          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <a href="#contact" className="btn btn-primary px-4 sm:px-5">
            <span className="sm:hidden">Contact</span>
            <span className="hidden sm:inline">Start a project</span>
            <ArrowUpRight className="hidden size-[1.1em] shrink-0 sm:block" />
          </a>
        </div>
      </div>
    </header>
  );
}
