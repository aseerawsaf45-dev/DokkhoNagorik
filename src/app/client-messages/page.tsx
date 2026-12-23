"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AlertTriangle, Check, Copy, Loader2, Sparkles } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { askForMessage, CHANGES, explainMessage, earnerFacts, MAX_INCOMING, MAX_NOTE, MESSAGE_KINDS, readDesk, writeDesk, type MessageDesk } from "@/lib/clientMessages";

const subscribeNoop = () => () => {};
const card = "rounded-[20px] bg-white ring-1 ring-ink/10";
const h2 = "font-display type-semicondensed text-[22px] leading-tight font-semibold";
const primary = "press inline-flex h-12 items-center justify-center gap-2 rounded-full bg-paddy px-6 text-[15px] font-semibold text-white hover:bg-paddy-deep disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed";
const quiet = "press inline-flex h-11 items-center justify-center gap-2 rounded-full px-4 text-[14px] font-medium ring-1 ring-inset ring-ink/20 hover:ring-ink/40 disabled:opacity-50 cursor-pointer";
const field = "mt-2 w-full rounded-xl bg-white px-4 py-3 text-[15px] leading-relaxed ring-1 ring-inset ring-ink/15 focus:outline-none focus:ring-2 focus:ring-paddy";

export default function ClientMessagesPage() {
  const { currentUser } = useApp();
  const isClient = useSyncExternalStore(subscribeNoop, () => true, () => false);
  if (!isClient || !currentUser) return <div className="h-96 max-w-4xl rounded-[20px] bg-ink/5" aria-busy="true" aria-label="Loading" />;
  return <Desk key={currentUser.id} userId={currentUser.id} name={currentUser.name} real={Boolean(currentUser.cloud)} />;
}

function Desk({ userId, name, real }: { userId: string; name: string; real: boolean }) {
  const [d, setD] = useState<MessageDesk>(() => readDesk(userId));
  const [facts] = useState(() => earnerFacts(userId, name));
  const [lang, setLang] = useState<"bn" | "en">("bn");
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [meaning, setMeaning] = useState<{ of: string; text: string } | null>(null);
  const result = useRef<HTMLElement | null>(null);
  const kind = MESSAGE_KINDS.find((k) => k.id === d.kind) ?? MESSAGE_KINDS[0];
  const help = d.help;
  const blanks = help ? (help.message.match(/\[[^\]]+\]/g) ?? []).length : 0;
  const ready = kind.needsIncoming ? d.incoming.trim().length >= 20 : d.note.trim().length >= 10;

  const save = (next: MessageDesk) => {
    setD(next);
    writeDesk(userId, next);
  };
  const run = async (change?: string) => {
    if (busy) return;
    setBusy(change ?? "write");
    setError("");
    setCopied(false);
    try {
      const got = await askForMessage({ kind: kind.id, incoming: d.incoming, note: d.note, facts, lang, ...(change && help ? { change, draft: help.message } : {}) });
      save({ ...d, help: change && help ? { ...help, message: got.message } : got });
      if (!change) setTimeout(() => result.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy("");
    }
  };
  const explain = async () => {
    if (busy || !help) return;
    setBusy("explain");
    setError("");
    try {
      setMeaning({ of: help.message, text: await explainMessage(help.message) });
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy("");
    }
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(help!.message);
      setCopied(true);
    } catch {
      setError("Couldn't copy. Select the message and copy it yourself.");
    }
  };

  return (
    <div className="max-w-4xl text-ink">
      <h1 className="font-display type-semicondensed text-[clamp(30px,3.6vw,40px)] leading-[1.05] font-semibold">Client messages</h1>
      <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-soft">
        Paste a job post or a client&apos;s message. The AI shows what they want and drafts your reply using only what is true about you. You edit it and send it yourself.
      </p>

      <section aria-label="Your message" className={`${card} mt-6 p-4 sm:p-6`}>
        <fieldset disabled={!!busy}>
          <legend className="text-[14.5px] font-semibold">What do you want to write?</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {MESSAGE_KINDS.map((k) => (
              <button
                key={k.id}
                type="button"
                aria-pressed={k.id === kind.id}
                onClick={() => save({ ...d, kind: k.id, help: k.id === kind.id ? help : null })}
                className={`press min-h-11 rounded-full px-4 text-[14px] font-medium ring-1 ring-inset cursor-pointer ${k.id === kind.id ? "bg-paddy text-white ring-paddy" : "ring-ink/20 hover:ring-ink/40"}`}
              >
                {k.title} <span lang="bn" className="opacity-80">· {k.bn}</span>
              </button>
            ))}
          </div>

          <label className="mt-6 block text-[14.5px] font-semibold">
            {kind.incoming}
            <textarea rows={7} maxLength={MAX_INCOMING} value={d.incoming} onChange={(e) => setD({ ...d, incoming: e.target.value })} onBlur={() => writeDesk(userId, d)} className={`${field} font-normal`} />
          </label>
          <label className="mt-5 block text-[14.5px] font-semibold">
            Your own words{kind.needsIncoming ? " (makes it stand out)" : ""}
            <span lang="bn" className="block text-[13.5px] font-normal text-ink-soft">বাংলা বা English, দুই-এক লাইন লিখুন</span>
            <textarea rows={3} maxLength={MAX_NOTE} value={d.note} onChange={(e) => setD({ ...d, note: e.target.value })} onBlur={() => writeDesk(userId, d)} placeholder={kind.hint} className={`${field} font-normal`} />
          </label>
        </fieldset>

        <p className="mt-4 text-[13.5px] leading-relaxed text-ink-soft">
          The AI also knows: {[facts.title, facts.skills.length ? `${facts.skills.length} skills` : "", facts.portfolio.length ? `${facts.portfolio.length} portfolio projects` : "", facts.passedTasks.length ? `${facts.passedTasks.length} passed tasks` : ""].filter(Boolean).join(", ")}.{" "}
          <Link href={real ? "/onboarding/earner" : "/earner/profile"} className="font-semibold text-paddy underline underline-offset-4">Edit your profile</Link>
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button type="button" onClick={() => void run()} disabled={!ready || !!busy} className={primary}>
            {busy === "write" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Sparkles className="h-4 w-4" aria-hidden />}
            {busy === "write" ? "Writing…" : help ? "Write it again" : "Help me write"}
          </button>
          <label className="flex items-center gap-2 text-[14px] text-ink-soft">
            Advice in
            <select value={lang} onChange={(e) => setLang(e.target.value === "en" ? "en" : "bn")} className="h-11 rounded-full bg-white px-3 text-ink ring-1 ring-inset ring-ink/20">
              <option value="bn">বাংলা</option>
              <option value="en">English</option>
            </select>
          </label>
        </div>
        <p className="mt-3 text-[13px] text-ink-muted">Leave out passwords, bank details and private client information. The text goes to Google Gemini to write the draft.</p>
        {error && <p role="alert" className="mt-3 text-[14.5px] font-medium text-shapla">{error}</p>}
      </section>

      {help && (
        <section ref={result} aria-label="Your draft" className="mt-4 scroll-mt-20 space-y-4">
          {help.warnings.length > 0 && (
            <div className="rounded-[20px] bg-shapla-wash p-4 sm:p-6">
              <h2 className="flex items-center gap-2 text-[16px] font-semibold text-shapla"><AlertTriangle className="h-5 w-5" aria-hidden /> {!help.scam ? "Be careful with this client" : "This looks like a scam. Don't apply."}</h2>
              {help.scam && <p className="mt-2 text-[15px] leading-relaxed">Don&apos;t send money, passwords, codes or ID. The AI didn&apos;t write a reply.</p>}
              <ul className="mt-3 space-y-3 text-[15px] leading-relaxed">
                {help.warnings.map((w) => (
                  <li key={w.quote}><q className="font-medium">{w.quote}</q><span className="block text-ink-soft">{w.why}</span></li>
                ))}
              </ul>
            </div>
          )}
          {(help.wants.length > 0 || help.ask.length > 0) && (
            <div className={`${card} grid gap-6 p-4 sm:grid-cols-2 sm:p-6`}>
              {help.wants.length > 0 && <Points title="What the client wants" items={help.wants} />}
              {help.ask.length > 0 && <Points title="Ask before you agree" items={help.ask} />}
            </div>
          )}
          {!help.scam && <div className={`${card} p-4 sm:p-6`}>
            <h2 className={h2}><label htmlFor="cm-draft">Your draft</label></h2>
            <p aria-live="polite" className="mt-1 text-[14px] text-ink-soft">
              {blanks > 0 ? `Fill in ${blanks} ${blanks === 1 ? "blank" : "blanks"} in [square brackets] before you send it.` : "Read it once and change anything that doesn't sound like you."}
            </p>
            <textarea id="cm-draft" rows={14} value={help.message} onChange={(e) => { setCopied(false); setD({ ...d, help: { ...help, message: e.target.value } }); }} onBlur={() => writeDesk(userId, d)} readOnly={!!busy} className={field} />
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" onClick={() => void copy()} disabled={!!busy} className={`${primary} h-11`}>
                {copied ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />} {copied ? "Copied" : "Copy message"}
              </button>
              {CHANGES.map((c) => (
                <button key={c.id} type="button" onClick={() => void run(c.id)} disabled={!!busy} className={quiet}>
                  {busy === c.id && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />} {c.label}
                </button>
              ))}
            </div>
            <div className="mt-5 border-t border-ink/10 pt-4" lang="bn">
              {meaning?.of === help.message ? (
                <p aria-live="polite" className="whitespace-pre-line text-[15px] leading-relaxed text-ink-soft">{meaning.text}</p>
              ) : (
                <button type="button" onClick={() => void explain()} disabled={!!busy} className={quiet}>
                  {busy === "explain" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />} বাংলায় বুঝিয়ে দাও
                </button>
              )}
            </div>
          </div>}
        </section>
      )}
    </div>
  );
}

function Points({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h2 className="text-[16px] font-semibold">{title}</h2>
      <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-ink-soft">{items.map((x) => <li key={x}>{x}</li>)}</ul>
    </div>
  );
}
