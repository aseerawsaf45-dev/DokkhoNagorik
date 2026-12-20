"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";

type Explain = { simple: string; example: string; terms: { term: string; meaning: string }[]; mistake: string; tryIt: string };

/** "Explain simply" in the topic drawer: an AI explanation of this topic in English or Bangla. */
export function ExplainTopic({ roadmapSlug, topicId }: { roadmapSlug: string; topicId: string }) {
  const [lang, setLang] = useState<"en" | "bn" | null>(null);
  const [data, setData] = useState<Partial<Record<"en" | "bn", Explain>>>({});
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  const load = async (l: "en" | "bn") => {
    setLang(l);
    setMsg("");
    if (data[l]) return;
    setBusy(true);
    try {
      const res = await fetch(`/api/explain?roadmap=${encodeURIComponent(roadmapSlug)}&topic=${encodeURIComponent(topicId)}&lang=${l}`);
      const d = await res.json();
      if (d.status === "ok") setData((x) => ({ ...x, [l]: d.explain }));
      else setMsg(d.message || "The AI couldn't explain this right now.");
    } catch {
      setMsg("Couldn't reach the AI. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  };

  const e = lang ? data[lang] : undefined;
  const btn = (l: "en" | "bn", label: string) => (
    <button
      type="button"
      onClick={() => load(l)}
      aria-pressed={lang === l}
      disabled={busy}
      className={`press inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-[14px] font-semibold ring-1 ring-inset disabled:opacity-60 ${
        lang === l ? "bg-paddy text-white ring-paddy" : "bg-white/70 text-ink ring-ink/15 hover:bg-white"
      }`}
    >
      <Sparkles className="h-4 w-4" aria-hidden />
      {label}
    </button>
  );

  return (
    <section aria-labelledby={`explain-${topicId}`} className="mt-7 rounded-2xl bg-paddy-wash/50 p-4 ring-1 ring-inset ring-paddy/20">
      <h3 id={`explain-${topicId}`} className="text-[15px] font-semibold">
        Explain it simply
      </h3>
      <div className="mt-2.5 flex flex-wrap gap-2">
        {btn("en", "In English")}
        {btn("bn", "বাংলায় বুঝিয়ে দাও")}
      </div>
      <div aria-live="polite" lang={lang === "bn" ? "bn" : undefined}>
        {busy && <p className="mt-3 text-[14px] text-ink-soft">Writing an explanation…</p>}
        {msg && <p className="mt-3 text-[14px] text-ink-soft">{msg}</p>}
        {e && !busy && (
          <div className="mt-4 space-y-4 text-[15.5px] leading-[1.65]">
            <p>{e.simple}</p>
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-wide text-paddy">{lang === "bn" ? "উদাহরণ" : "Example"}</p>
              <p className="mt-1 text-ink-soft">{e.example}</p>
            </div>
            {e.terms.length > 0 && (
              <dl className="space-y-1.5">
                {e.terms.map((t) => (
                  <div key={t.term}>
                    <dt className="inline font-semibold">{t.term}: </dt>
                    <dd className="inline text-ink-soft">{t.meaning}</dd>
                  </div>
                ))}
              </dl>
            )}
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-wide text-paddy">{lang === "bn" ? "সাধারণ ভুল" : "Common mistake"}</p>
              <p className="mt-1 text-ink-soft">{e.mistake}</p>
            </div>
            {e.tryIt && (
              <div>
                <p className="text-[13px] font-semibold uppercase tracking-wide text-paddy">{lang === "bn" ? "১০ মিনিটে চেষ্টা করো" : "Try it in 10 minutes"}</p>
                <p className="mt-1 text-ink-soft">{e.tryIt}</p>
              </div>
            )}
            <p className="text-[12.5px] text-ink-muted">Written by Gemini from this topic. AI can make mistakes; the resources below are the reference.</p>
          </div>
        )}
      </div>
    </section>
  );
}
