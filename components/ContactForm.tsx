"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";

const field = "mt-2 min-h-12 w-full rounded-lg border border-white/20 bg-ink px-4 py-3 text-base outline-none transition focus:border-volt";

/** Goes to Vicious OS > Inbox. With `choice` it is the Home Ground sign-up: no message, one choice instead. */
export function ContactForm({ kind = "contact", choice, submit }: { kind?: "contact" | "home_ground"; choice?: { label: string; options: string[] }; submit?: string }) {
  const t = useTranslations("contact.form");
  const [state, setState] = useState<"idle" | "busy" | "sent" | "failed">("idle");

  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const { interest, ...rest } = Object.fromEntries(new FormData(form).entries());
    setState("busy");
    try {
      const r = await fetch("/api/form", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ kind, ...rest, details: interest ? { interest } : {} }) });
      const ok = r.ok && (await r.json()).ok;
      if (ok) form.reset();
      setState(ok ? "sent" : "failed");
    } catch { setState("failed"); }
  };

  return (
    <form onSubmit={send} className="mt-8 space-y-5">
      <label className="block text-sm font-semibold">{t("name")}<input required name="name" minLength={2} maxLength={120} autoComplete="name" className={field} /></label>
      <label className="block text-sm font-semibold">{t("email")}<input required type="email" name="email" maxLength={200} autoComplete="email" className={field} /></label>
      {choice ? (
        <label className="block text-sm font-semibold">{choice.label}
          <select required name="interest" className={field}>{choice.options.map((o) => <option key={o} className="bg-ink">{o}</option>)}</select>
        </label>
      ) : (
        <label className="block text-sm font-semibold">{t("message")}<textarea required name="message" rows={5} maxLength={3000} className={field} /></label>
      )}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -start-[9999px] h-px w-px" />
      <button type="submit" disabled={state === "busy"} className="min-h-12 rounded-full bg-volt px-8 py-3 text-sm font-bold text-void transition hover:brightness-110 disabled:opacity-60">
        {state === "busy" ? t("sending") : submit ?? t("submit")}
      </button>
      <p role="status" className="min-h-6 text-base">{state === "sent" ? t("sent") : state === "failed" ? t("failed") : ""}</p>
    </form>
  );
}
