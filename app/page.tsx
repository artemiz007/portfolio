import type { CSSProperties } from "react";
import Image from "next/image";
import { ContactForm } from "@/components/contact-form";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  IconBrand,
  IconCheck,
  IconCode,
  IconWorkflow,
} from "@/components/icons";
import { ScrollProgress } from "@/components/scroll-progress";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StockPilotExplorer } from "@/components/stockpilot-explorer";

const EMAIL = "gokulnandan007@gmail.com";
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const PRACTICE_LINES = [
  "Brand systems with a point of view",
  "Product flows built around decisions",
  "Next.js builds that ship",
] as const;

const PRINCIPLES = [
  {
    label: "Speed",
    title: "The next action comes first.",
    body: "Fewer taps, clearer labels, and a short path from “what is wrong?” to “what do I do?”",
  },
  {
    label: "States",
    title: "Real conditions shape the screen.",
    body: "Low stock, expiry, delayed deliveries, and mismatched counts are designed first—not squeezed in at the end.",
  },
  {
    label: "Clarity",
    title: "Plain language over product theatre.",
    body: "If a label needs a glossary, it is not finished. The interface should sound like the person using it.",
  },
] as const;

const SERVICES = [
  {
    code: "S.01",
    title: "Brand & Visual Systems",
    icon: IconBrand,
    description:
      "For founders who need to look credible before the first sales call, and stay consistent after it.",
    deliverables: [
      "Positioning and message hierarchy",
      "Identity system: mark, type, colour, layout",
      "Usage examples across web, deck, and social",
      "Practical rules your team can apply",
    ],
    process:
      "A short discovery, one clear direction, and a system shown in real use—not only in a slide deck.",
  },
  {
    code: "S.02",
    title: "Product UX & Workflows",
    icon: IconWorkflow,
    description:
      "For teams whose product works, but asks too much of the person using it.",
    deliverables: [
      "Flow map and the decisions inside it",
      "Wireframes and a reusable interface system",
      "Real states: empty, loading, error, low stock",
      "A clickable prototype to review before build",
    ],
    process:
      "We map the current path, remove steps that do not earn their place, then test the flow against real conditions.",
  },
  {
    code: "S.03",
    title: "Responsive Web Engineering",
    icon: IconCode,
    description:
      "For a brand or product that needs a fast, accessible Next.js site—not a template with your logo on it.",
    deliverables: [
      "Next.js and TypeScript build",
      "Layouts from 360 px mobile to wide desktop",
      "Accessibility, motion, and performance pass",
      "Code and notes your team can maintain",
    ],
    process:
      "I build in short reviewable stages, check the result on real devices, and hand over the code with clear notes.",
  },
] as const;

function reveal(delay: number) {
  return { "--reveal-delay": `${delay}ms` } as CSSProperties;
}

function AmbientBackground() {
  return (
    <div aria-hidden="true" className="ambient">
      <span className="liquid liquid-a" />
      <span className="liquid liquid-b" />
      <span className="liquid liquid-c" />
      <span className="liquid liquid-d" />
      <span className="liquid liquid-e" />
      <div className="ambient-grid" />
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <AmbientBackground />
      <ScrollProgress />
      <SiteHeader />

      <main id="main" className="relative z-10">
        <section id="top" aria-labelledby="hero-title" className="border-b border-ink/10">
          <div className="shell flex min-h-[calc(100svh-4rem)] flex-col justify-center py-12 lg:min-h-[calc(100svh-5rem)] lg:py-16">
            <div className="grid grid-cols-4 gap-x-4 md:grid-cols-8 lg:grid-cols-12 lg:gap-x-6">
              <div className="col-span-4 min-w-0 md:col-span-8 lg:col-span-8">
                <p className="hero-reveal eyebrow" style={reveal(0)}>
                  Product designer &amp; web engineer{" "}
                  <span aria-hidden="true" className="text-ink/35">
                    /
                  </span>{" "}
                  Dubai, UAE
                </p>

                <h1
                  id="hero-title"
                  className="hero-reveal mt-6 font-serif text-[clamp(3.4rem,10vw,8.4rem)] leading-[0.88] tracking-[-0.035em] text-ink sm:mt-8"
                  style={reveal(40)}
                >
                  <span className="block">Gokul</span>{" "}
                  <span className="block italic text-ink/90">Nandakumar</span>
                </h1>

                <p
                  className="hero-reveal mt-7 max-w-[20ch] font-serif text-[clamp(1.85rem,3.4vw,3.2rem)] leading-[1.04] tracking-[-0.02em] text-ink sm:mt-9"
                  style={reveal(80)}
                >
                  I turn operational complexity into brands, interfaces, and
                  web products that make the next action obvious.
                </p>

                <div className="hero-reveal mt-7 sm:mt-8" style={reveal(120)}>
                  <p className="max-w-[56ch] text-[1.02rem] leading-[1.75] text-muted sm:text-[1.08rem]">
                    I’m a product designer and web engineer based in Dubai. My
                    work sits where strategy, interface design, and front-end
                    engineering meet—with a bias for clarity over clutter.
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a href="#work" className="btn btn-primary">
                      See the work
                      <ArrowDown />
                    </a>
                    <a href="#contact" className="btn btn-secondary">
                      Start a conversation
                      <ArrowRight />
                    </a>
                  </div>
                </div>
              </div>

              <div className="col-span-4 mt-12 flex min-w-0 flex-col gap-4 md:col-span-8 lg:col-span-3 lg:col-start-10 lg:mt-0 lg:self-end">
                <figure
                  className="hero-reveal glass min-w-0 rounded-[2rem] p-2.5"
                  style={reveal(140)}
                >
                  <Image
                    src={`${BASE_PATH}/gokul.jpg`}
                    alt="Portrait of Gokul Nandakumar"
                    width={900}
                    height={900}
                    priority
                    sizes="(min-width: 1024px) 22vw, (min-width: 768px) 60vw, 90vw"
                    className="aspect-square w-full rounded-[1.55rem] object-cover"
                  />
                </figure>

              <aside
                aria-label="Practice at a glance"
                className="hero-reveal glass min-w-0 rounded-[1.75rem] p-5 lg:p-6"
                style={reveal(160)}
              >
                <p className="eyebrow">Practice</p>
                <ul className="mt-2">
                  {PRACTICE_LINES.map((line, index) => (
                    <li
                      key={line}
                      className="flex gap-3 border-b border-ink/10 py-3 text-sm leading-snug text-ink-soft last:border-b-0"
                    >
                      <span className="font-mono text-[0.68rem] tabular-nums leading-5 text-accent">
                        0{index + 1}
                      </span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#work"
                  className="link-arrow mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ink"
                >
                  See the StockPilot AI build
                  <ArrowRight className="link-arrow-icon size-[1.05em] shrink-0" />
                </a>
              </aside>
              </div>
            </div>
          </div>
        </section>

        <section
          id="origin"
          aria-labelledby="origin-title"
          className="scroll-mt-20 border-b border-ink/10 py-20 sm:py-24 lg:py-32"
        >
          <div className="shell grid grid-cols-4 gap-x-4 gap-y-8 md:grid-cols-8 lg:grid-cols-12 lg:gap-x-6">
            <div className="col-span-4 md:col-span-8 lg:col-span-3">
              <p className="eyebrow">
                <span className="text-accent">01</span> / Origin
              </p>
              <p className="mt-3 font-serif text-[1.45rem] italic leading-tight tracking-[-0.01em] text-ink-soft">
                Non-traditional builder
              </p>
            </div>

            <div className="glass col-span-4 min-w-0 rounded-[2rem] p-6 sm:p-8 md:col-span-8 lg:col-span-9 lg:p-10">
              <h2
                id="origin-title"
                className="max-w-[21ch] font-serif text-[clamp(2.5rem,5.5vw,5.2rem)] leading-[0.98] tracking-[-0.03em] text-ink"
              >
                I did not start in a studio. I started where the stock count has
                to be right.
              </h2>

              <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2">
                <div className="space-y-5 text-[1.02rem] leading-[1.78] text-ink-soft">
                  <p>
                    For more than four years, I worked in hospitality,
                    warehouse, and logistics operations in the UAE and India. I
                    led a 13-person hub team, worked with FEFO/FIFO rotation
                    and expiry windows, built demand and replenishment
                    forecasts, reconciled stock against the records, and used
                    ERP, WMS, and Excel tools every day.
                  </p>
                  <p>
                    That work changed what I think a good interface is. A
                    screen is not finished because it looks clean. It is
                    finished when a tired shift lead can see what needs
                    attention, why it matters, and what to do next.
                  </p>
                </div>

                <div className="space-y-5 text-[1.02rem] leading-[1.78] text-muted">
                  <p>
                    So I design for speed, plain language, and real operational
                    states. Low stock. Delayed delivery. Expiring batches. A
                    count that does not match. Those states are not edge cases
                    to hide in a settings page. They are the product.
                  </p>
                  <p>
                    Today I bring that same lens to brands, product workflows,
                    and Next.js builds: fewer steps under pressure, fewer words
                    that do no work, and nothing on the screen that makes the
                    next action harder to find.
                  </p>
                </div>
              </div>

              <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {PRINCIPLES.map((principle, index) => (
                  <li
                    key={principle.label}
                    className="glass-tile rounded-2xl p-5 sm:p-6"
                  >
                    <p className="eyebrow tabular-nums">
                      <span className="text-accent">0{index + 1}</span> /{" "}
                      {principle.label}
                    </p>
                    <p className="mt-3 font-serif text-[1.6rem] leading-[1.08] tracking-[-0.015em] text-ink">
                      {principle.title}
                    </p>
                    <p className="mt-2 text-sm leading-[1.7] text-muted">
                      {principle.body}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section
          id="work"
          aria-labelledby="work-title"
          className="scroll-mt-20 border-b border-ink/10 py-20 sm:py-24 lg:py-32"
        >
          <div className="shell grid grid-cols-4 gap-x-4 gap-y-8 md:grid-cols-8 lg:grid-cols-12 lg:gap-x-6">
            <div className="col-span-4 md:col-span-8 lg:col-span-3">
              <p className="eyebrow">
                <span className="text-accent">02</span> / Selected work
              </p>
            </div>

            <div className="col-span-4 min-w-0 md:col-span-8 lg:col-span-9">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-x-6">
                <div className="lg:col-span-7">
                  <p className="eyebrow text-accent">
                    Live product · Store inventory &amp; expiry web app
                  </p>
                  <h2
                    id="work-title"
                    className="mt-4 font-serif text-[clamp(3rem,6vw,5.8rem)] leading-[0.92] tracking-[-0.035em] text-ink"
                  >
                    StockPilot <span className="italic">AI</span>
                  </h2>
                  <p className="mt-5 max-w-[44ch] font-serif text-[clamp(1.55rem,2.5vw,2.25rem)] leading-[1.12] tracking-[-0.015em] text-ink-soft">
                    Inventory and expiry clarity for cloud kitchens,
                    restaurants, specialty grocers, and cold warehouses.
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <p className="max-w-[58ch] leading-[1.78] text-muted">
                    StockPilot AI is a store inventory and expiry management web
                    app. It tracks batches in FIFO order, escalates expiry risk
                    across 30-, 14-, 7-, 3-, and 0-day windows, flags low stock,
                    and keeps every movement on an immutable batch ledger. Its
                    read-only AI assistant answers questions from live stock
                    data; people still make every stock change. It is built
                    with Next.js 16, React 19, TypeScript 5.7, and Tailwind CSS
                    v4.
                  </p>

                  <dl className="mt-6 grid grid-cols-2 gap-3 text-sm">
                    <div className="glass-tile min-w-0 rounded-2xl p-4">
                      <dt className="eyebrow">Role</dt>
                      <dd className="mt-2 leading-relaxed text-ink">
                        Brand, product design, web build
                      </dd>
                    </div>
                    <div className="glass-tile min-w-0 rounded-2xl p-4">
                      <dt className="eyebrow">Status</dt>
                      <dd className="mt-2 leading-relaxed text-ink">
                        Live at stockpilotai.trade
                      </dd>
                    </div>
                  </dl>

                  <a
                    href="https://stockpilotai.trade"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-arrow mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ink underline decoration-accent/50 underline-offset-4"
                  >
                    Visit the live product
                    <ArrowUpRight className="link-arrow-icon size-[1.05em] shrink-0" />
                  </a>
                </div>
              </div>

              <div className="mt-10 lg:mt-14">
                <StockPilotExplorer />
              </div>
            </div>
          </div>
        </section>

        <section
          id="services"
          aria-labelledby="services-title"
          className="scroll-mt-20 border-b border-ink/10 py-20 sm:py-24 lg:py-32"
        >
          <div className="shell grid grid-cols-4 gap-x-4 gap-y-8 md:grid-cols-8 lg:grid-cols-12 lg:gap-x-6">
            <div className="col-span-4 md:col-span-8 lg:col-span-3">
              <p className="eyebrow">
                <span className="text-accent">03</span> / How we can work
                together
              </p>
            </div>

            <div className="col-span-4 min-w-0 md:col-span-8 lg:col-span-9">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-x-6">
                <h2
                  id="services-title"
                  className="max-w-[14ch] font-serif text-[clamp(2.6rem,5vw,4.9rem)] leading-[0.98] tracking-[-0.03em] text-ink lg:col-span-7"
                >
                  Three ways to make the work clearer.
                </h2>
                <p className="max-w-[48ch] leading-[1.78] text-muted lg:col-span-5">
                  Most engagements combine two of these. Bring a finished
                  strategy, a rough idea, or a product that works but feels
                  harder to use than it should.
                </p>
              </div>

              <ul className="mt-10 grid grid-cols-1 gap-5 lg:mt-12 lg:grid-cols-3">
                {SERVICES.map((service) => {
                  const Icon = service.icon;

                  return (
                    <li
                      key={service.code}
                      className="glass flex min-w-0 flex-col rounded-[1.75rem] p-6 sm:p-7 xl:p-8"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <span
                          aria-hidden="true"
                          className="glass-tile grid size-11 place-items-center rounded-2xl text-accent"
                        >
                          <Icon className="size-5 shrink-0" />
                        </span>
                        <span className="font-mono text-[0.68rem] tabular-nums tracking-[0.14em] text-muted">
                          {service.code}
                        </span>
                      </div>

                      <h3 className="mt-7 font-serif text-[1.9rem] leading-[1.05] tracking-[-0.02em] text-ink xl:text-[2.05rem]">
                        {service.title}
                      </h3>
                      <p className="mt-3 text-[0.97rem] leading-[1.7] text-muted">
                        {service.description}
                      </p>

                      <div className="mt-7 border-t border-ink/10 pt-5">
                        <p className="eyebrow">What you get</p>
                        <ul className="mt-3 space-y-2.5">
                          {service.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex gap-2.5 text-sm leading-relaxed text-ink-soft"
                            >
                              <IconCheck className="mt-0.5 text-accent" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-auto pt-7">
                        <p className="eyebrow">How it runs</p>
                        <p className="mt-2 text-sm leading-[1.7] text-muted">
                          {service.process}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-ink/10 pt-6 lg:grid-cols-12 lg:items-center lg:gap-x-6">
                <p className="max-w-[68ch] text-sm leading-[1.75] text-muted lg:col-span-8">
                  Every project starts with a short fit conversation. I scope
                  the work, confirm what is included, and agree on checkpoints
                  before anything is built. If I am not the right person for
                  the job, I will say so.
                </p>
                <div className="lg:col-span-4 lg:text-right">
                  <a
                    href="#contact"
                    className="link-arrow inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ink underline decoration-accent/50 underline-offset-4"
                  >
                    Talk about your project
                    <ArrowRight className="link-arrow-icon size-[1.05em] shrink-0" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="contact"
          aria-labelledby="contact-title"
          className="scroll-mt-20 py-20 sm:py-24 lg:py-32"
        >
          <div className="shell grid grid-cols-4 gap-x-4 gap-y-10 md:grid-cols-8 lg:grid-cols-12 lg:gap-x-6">
            <div className="col-span-4 min-w-0 md:col-span-8 lg:col-span-5">
              <p className="eyebrow">
                <span className="text-accent">04</span> / Contact
              </p>
              <h2
                id="contact-title"
                className="mt-5 max-w-[12ch] font-serif text-[clamp(2.8rem,5.4vw,5.2rem)] leading-[0.96] tracking-[-0.03em] text-ink"
              >
                Have something that should be clearer?
              </h2>
              <p className="mt-6 max-w-[44ch] text-[1.02rem] leading-[1.78] text-muted">
                Tell me what you are building, what is getting in the way, and
                what a good outcome looks like. Email is the best way to reach
                me.
              </p>

              <a
                href={`mailto:${EMAIL}`}
                className="mt-7 inline-flex min-h-11 max-w-full flex-wrap items-center gap-x-2 gap-y-1 border-b border-ink/25 pb-1 font-serif text-[clamp(1.35rem,2.3vw,2rem)] leading-tight tracking-[-0.01em] text-ink hover:border-accent hover:text-accent"
              >
                <span className="break-words">{EMAIL}</span>
                <ArrowUpRight className="size-[0.85em] shrink-0" />
              </a>

              <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-ink/10 pt-6 text-sm">
                <div>
                  <dt className="eyebrow">Based in</dt>
                  <dd className="mt-2 leading-relaxed text-ink">Dubai, UAE</dd>
                </div>
                <div>
                  <dt className="eyebrow">Working</dt>
                  <dd className="mt-2 leading-relaxed text-ink">
                    Remote, or in person in Dubai
                  </dd>
                </div>
              </dl>
            </div>

            <div className="col-span-4 min-w-0 md:col-span-8 lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <div className="relative z-10">
        <SiteFooter />
      </div>
    </>
  );
}
