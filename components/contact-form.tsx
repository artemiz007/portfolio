"use client";

import { useId, useState, type FormEvent } from "react";
import { ArrowUpRight } from "@/components/icons";

const EMAIL = "gokulnandan007@gmail.com";

const NEEDS = [
  "Brand & visual systems",
  "Product UX & workflows",
  "Responsive web engineering",
  "Not sure yet",
] as const;

export function ContactForm() {
  const uid = useId();
  const [opened, setOpened] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const need = String(data.get("need") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const subject = encodeURIComponent(
      `${name || "Project enquiry"} — ${need || "New project"}`,
    );
    const body = encodeURIComponent(
      `Hi Gokul,\n\n${message}\n\n— ${name}\n${email}`,
    );

    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setOpened(true);
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-describedby={`${uid}-note`}
      className="glass rounded-[2rem] p-5 sm:p-8 lg:p-10"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 border-b border-ink/10 pb-5">
        <h3 className="font-serif text-[1.9rem] leading-none tracking-[-0.02em] text-ink sm:text-[2.2rem]">
          Tell me what you’re building.
        </h3>
        <span className="eyebrow whitespace-nowrap">No data is stored here</span>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${uid}-name`}
            className="mb-2 block text-sm font-medium text-ink"
          >
            Name
          </label>
          <input
            id={`${uid}-name`}
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your name"
            className="field"
          />
        </div>

        <div>
          <label
            htmlFor={`${uid}-email`}
            className="mb-2 block text-sm font-medium text-ink"
          >
            Email
          </label>
          <input
            id={`${uid}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            className="field"
          />
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor={`${uid}-need`}
          className="mb-2 block text-sm font-medium text-ink"
        >
          What do you need?
        </label>
        <select
          id={`${uid}-need`}
          name="need"
          required
          defaultValue={NEEDS[0]}
          className="field"
        >
          {NEEDS.map((need) => (
            <option key={need} value={need}>
              {need}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-5">
        <label
          htmlFor={`${uid}-message`}
          className="mb-2 block text-sm font-medium text-ink"
        >
          What are you building?
        </label>
        <textarea
          id={`${uid}-message`}
          name="message"
          required
          rows={5}
          placeholder="A short note on the product, the people who use it, and what feels stuck."
          className="field min-h-[8.25rem] resize-y"
        />
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" className="btn btn-primary w-full sm:w-auto">
          Open email draft
          <ArrowUpRight />
        </button>
        <p
          id={`${uid}-note`}
          className="max-w-[36ch] text-xs leading-relaxed text-muted"
        >
          This form opens your email app with the note filled in. Nothing is
          sent until you press send.
        </p>
      </div>

      <div role="status" aria-live="polite">
        {opened ? (
          <p className="glass-tile mt-5 rounded-2xl border-l-2 border-l-accent px-4 py-3 text-sm leading-relaxed text-ink">
            Your email app should open with the message ready to send. If it
            does not, email{" "}
            <a
              href={`mailto:${EMAIL}`}
              className="font-medium underline underline-offset-4"
            >
              {EMAIL}
            </a>
            .
          </p>
        ) : null}
      </div>
    </form>
  );
}
