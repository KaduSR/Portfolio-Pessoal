"use client";

import { useMemo, useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { useContent } from "@/lib/i18n/hooks";

export function ContactForm() {
  const { ui } = useContent();
  const endpoint = useMemo(
    () => process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT?.trim() ?? "",
    [],
  );
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    if (!endpoint) {
      const name = String(data.get("name") ?? "");
      const email = String(data.get("email") ?? "");
      const message = String(data.get("message") ?? "");
      const subject = encodeURIComponent(`${ui.form.subject} — ${name}`);
      const body = encodeURIComponent(`${ui.form.name}: ${name}\n${ui.form.email}: ${email}\n\n${message}`);
      window.location.href = `mailto:kaduribeiro@kadudev.com?subject=${subject}&body=${body}`;
      return;
    }

    try {
      setStatus("sending");
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: data,
      });

      if (!response.ok) {
        throw new Error(ui.form.error);
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="mb-2 block text-sm font-medium text-zinc-800 dark:text-zinc-200" htmlFor="name">
          {ui.form.name}
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          placeholder={ui.form.namePlaceholder}
          className="w-full rounded-2xl border border-zinc-300 bg-white px-4 py-3 text-zinc-950 dark:border-white/10 dark:bg-black/30 dark:text-white outline-none transition placeholder:text-zinc-500 focus:border-amber-400/50"
        />
      </div>
      <div>
        <label className="mb-2 block text-sm font-medium text-zinc-800 dark:text-zinc-200" htmlFor="email">
          {ui.form.email}
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder={ui.form.emailPlaceholder}
          className="w-full rounded-2xl border border-zinc-300 bg-white px-4 py-3 text-zinc-950 dark:border-white/10 dark:bg-black/30 dark:text-white outline-none transition placeholder:text-zinc-500 focus:border-amber-400/50"
        />
      </div>
      <div>
        <label className="mb-2 block text-sm font-medium text-zinc-800 dark:text-zinc-200" htmlFor="message">
          {ui.form.message}
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          placeholder={ui.form.messagePlaceholder}
          className="w-full rounded-2xl border border-zinc-300 bg-white px-4 py-3 text-zinc-950 dark:border-white/10 dark:bg-black/30 dark:text-white outline-none transition placeholder:text-zinc-500 focus:border-amber-400/50"
        />
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-amber-400 px-6 py-3 font-semibold text-zinc-950 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-70"
      >
        <Send className="h-4 w-4" />
        {status === "sending" ? ui.form.sending : ui.form.submit}
      </button>
      {status === "success" ? (
        <p role="status" aria-live="polite" className="text-sm text-emerald-700 dark:text-emerald-300">{ui.form.success}</p>
      ) : null}
      {status === "error" ? (
        <p role="alert" className="text-sm text-rose-700 dark:text-rose-300">{ui.form.error}</p>
      ) : null}
    </form>
  );
}
