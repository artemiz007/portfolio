import { ArrowUpRight } from "@/components/icons";

const NAV_ITEMS = [
  { href: "#work", label: "Work" },
  { href: "#origin", label: "Origin" },
  { href: "#services", label: "Services" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-stone/95 backdrop-blur-md">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-3 focus:text-sm focus:text-stone"
      >
        Skip to content
      </a>

      <div className="shell flex h-16 items-center justify-between gap-3 lg:h-20">
        <a
          href="#top"
          aria-label="Gokul Nandakumar, back to top"
          className="inline-flex min-h-11 min-w-0 items-center gap-2.5 sm:gap-3"
        >
          <span
            aria-hidden="true"
            className="grid size-9 shrink-0 place-items-center rounded-[2px] bg-ink pb-0.5 font-serif text-[1.45rem] leading-none text-stone"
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
