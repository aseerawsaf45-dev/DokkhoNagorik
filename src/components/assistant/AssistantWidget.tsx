"use client";

import { Fragment, useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { ArrowUp, MessageCircle, RotateCcw, Square, X } from "lucide-react";
import { FocusMusic } from "./FocusMusic";

type Msg = { role: "user" | "assistant"; content: string };

const STARTERS = [
  "What should I charge for a 5-page business website in Dhaka?",
  "How do I turn a practice project into a strong case study?",
  "ফ্রন্টএন্ড শেখা শুরু করব কীভাবে?",
  "Which skill should I learn first if I only have a phone?",
];

const DASHBOARD = /^\/(learner|earner|business|admin)(\/|$)/;

/** Tiny, safe renderer: paragraphs, "- " / "1. " lists, **bold**, `code` and ``` blocks. No HTML injection. */
function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(\*\*[^*]+\*\*|`[^`]+`)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const tok = m[0];
    if (tok.startsWith("**")) out.push(<strong key={k++} className="font-semibold">{tok.slice(2, -2)}</strong>);
    else out.push(<code key={k++} className="rounded bg-ink/[0.06] px-1 py-0.5 text-[0.92em]">{tok.slice(1, -1)}</code>);
    last = m.index + tok.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function RichText({ text }: { text: string }) {
  const parts = text.split(/```/);
  return (
    <>
      {parts.map((part, i) => {
        if (i % 2 === 1) {
          const code = part.replace(/^[a-zA-Z0-9+-]*\n/, "");
          return (
            <pre key={i} className="my-2 overflow-x-auto rounded-xl bg-ink px-3 py-2.5 text-[12.5px] leading-relaxed text-field">
              <code>{code.replace(/\n$/, "")}</code>
            </pre>
          );
        }
        const blocks = part.split(/\n{2,}/).filter((b) => b.trim());
        return (
          <Fragment key={i}>
            {blocks.map((b, j) => {
              const lines = b.split("\n").filter((l) => l.trim());
              const isList = lines.length > 0 && lines.every((l) => /^\s*([-*•]|\d+[.)])\s+/.test(l));
              if (isList) {
                const ordered = /^\s*\d/.test(lines[0]);
                const Tag = ordered ? "ol" : "ul";
                return (
                  <Tag key={j} className={`my-1.5 space-y-1 pl-5 ${ordered ? "list-decimal" : "list-disc"}`}>
                    {lines.map((l, n) => (
                      <li key={n}>{inline(l.replace(/^\s*([-*•]|\d+[.)])\s+/, ""))}</li>
                    ))}
                  </Tag>
                );
              }
              return (
                <p key={j} className="my-1.5 first:mt-0 last:mb-0">
                  {lines.map((l, n) => (
                    <Fragment key={n}>
                      {n > 0 && <br />}
                      {inline(l)}
                    </Fragment>
                  ))}
                </p>
              );
            })}
          </Fragment>
        );
      })}
    </>
  );
}

export function AssistantWidget() {
  const pathname = usePathname() ?? "";
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);

  const onDashboard = DASHBOARD.test(pathname);
  const onCoach = pathname === "/learner/coach" || pathname === "/talk"; // that page is already a chat: no second chat button over it

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        launcherRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => () => abortRef.current?.abort(), []);

  const send = async (text: string) => {
    const question = text.trim();
    if (!question || busy) return;
    const history: Msg[] = [...messages, { role: "user", content: question }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setDraft("");
    setBusy(true);
    const controller = new AbortController();
    abortRef.current = controller;
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
        signal: controller.signal,
      });
      if (!res.body) throw new Error("No response body");
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let answer = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        answer += decoder.decode(value, { stream: true });
        setMessages([...history, { role: "assistant", content: answer }]);
      }
      if (!answer.trim()) {
        setMessages([...history, { role: "assistant", content: "No answer came back. Try asking again." }]);
      }
    } catch (err) {
      if ((err as Error).name !== "AbortError") {
        setMessages([
          ...history,
          { role: "assistant", content: "The assistant couldn't be reached. Check your connection and try again." },
        ]);
      }
    } finally {
      setBusy(false);
      abortRef.current = null;
    }
  };

  const stop = () => abortRef.current?.abort();
  const reset = () => {
    stop();
    setMessages([]);
    setDraft("");
    inputRef.current?.focus();
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    send(draft);
  };
  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      send(draft);
    }
  };

  const side = onDashboard ? "left-3 lg:left-[272px]" : "left-3 sm:left-4";

  return (
    <div className={`fixed bottom-3 sm:bottom-4 z-40 ${side} text-ink`}>
      {open && (
        <section
          id="assistant-panel"
          role="dialog"
          aria-label="DokkhoNagorik assistant"
          className="glass-strong glass-blur settle-in absolute bottom-14 left-0 flex h-[min(620px,calc(100dvh-112px))] w-[min(400px,calc(100vw-32px))] flex-col rounded-[24px]"
        >
          <header className="relative z-[2] flex items-center justify-between gap-3 border-b border-ink/10 px-5 py-3.5">
            <div>
              <h2 className="font-display type-semicondensed text-[19px] font-semibold leading-tight">Ask the assistant</h2>
              <p className="text-[12.5px] text-ink-muted">Learning, freelancing, pricing and hiring in Bangladesh</p>
            </div>
            <div className="flex items-center gap-1">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={reset}
                  aria-label="Start a new chat"
                  title="New chat"
                  className="grid h-9 w-9 place-items-center rounded-full text-ink-soft transition-colors hover:bg-ink/5 cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" strokeWidth={1.75} />
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  launcherRef.current?.focus();
                }}
                aria-label="Close assistant"
                className="grid h-9 w-9 place-items-center rounded-full text-ink-soft transition-colors hover:bg-ink/5 cursor-pointer"
              >
                <X className="h-4.5 w-4.5" strokeWidth={1.75} />
              </button>
            </div>
          </header>

          <div ref={listRef} className="relative z-[2] flex-1 overflow-y-auto px-5 py-4" aria-live="polite">
            {messages.length === 0 ? (
              <div>
                <p className="text-[14.5px] leading-relaxed text-ink-soft">
                  Ask about skills, portfolios, rates, clients, payments or how DokkhoNagorik works. Bangla or English
                  both work.
                </p>
                <ul className="mt-4 space-y-2">
                  {STARTERS.map((s) => (
                    <li key={s}>
                      <button
                        type="button"
                        onClick={() => send(s)}
                        className="w-full rounded-2xl bg-white/70 px-4 py-2.5 text-left text-[14px] leading-snug text-ink transition-colors hover:bg-white cursor-pointer"
                      >
                        {s}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <ol className="space-y-4">
                {messages.map((m, i) => (
                  <li key={i} className={m.role === "user" ? "flex justify-end" : ""}>
                    {m.role === "user" ? (
                      <p className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-br-md bg-ink px-4 py-2.5 text-[14.5px] leading-relaxed text-field">
                        {m.content}
                      </p>
                    ) : (
                      <div className="text-[14.5px] leading-relaxed text-ink">
                        {m.content ? (
                          <RichText text={m.content} />
                        ) : (
                          <span className="inline-flex items-center gap-2 text-ink-muted">
                            <span className="sr-only">Writing an answer</span>
                            <span aria-hidden className="stitch-x w-10 text-shapla/70" />
                          </span>
                        )}
                      </div>
                    )}
                  </li>
                ))}
              </ol>
            )}
          </div>

          <form onSubmit={onSubmit} className="relative z-[2] border-t border-ink/10 p-3">
            <label htmlFor="assistant-input" className="sr-only">
              Your question
            </label>
            <div className="flex items-end gap-2 rounded-2xl bg-white/80 p-1.5 ring-1 ring-inset ring-ink/10 focus-within:ring-2 focus-within:ring-paddy">
              <textarea
                id="assistant-input"
                ref={inputRef}
                rows={1}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Ask a question"
                maxLength={4000}
                className="max-h-32 min-h-[40px] flex-1 resize-none bg-transparent px-2.5 py-2 text-[14.5px] leading-snug placeholder:text-ink-muted focus:outline-none"
              />
              {busy ? (
                <button
                  type="button"
                  onClick={stop}
                  aria-label="Stop answering"
                  className="press grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ink text-field cursor-pointer"
                >
                  <Square className="h-3.5 w-3.5 fill-current" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!draft.trim()}
                  aria-label="Send question"
                  className="press grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-paddy text-white hover:bg-paddy-deep disabled:bg-ink/15 disabled:text-ink-muted cursor-pointer disabled:cursor-default"
                >
                  <ArrowUp className="h-4.5 w-4.5" strokeWidth={2} />
                </button>
              )}
            </div>
            <p className="mt-2 px-1 text-[11.5px] text-ink-muted">
              Answers are AI-generated and can be wrong. Check tax and legal points with a professional.
            </p>
          </form>
        </section>
      )}

      <div className="flex items-center gap-2">
        <button
          ref={launcherRef}
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="assistant-panel"
          aria-label={open ? "Close the assistant" : "Ask the AI assistant a question"}
          title={open ? "Close" : "Ask a question"}
          className={`glass-strong glass-blur glass-button h-11 w-11 place-items-center rounded-full cursor-pointer ${onCoach && !open ? "hidden" : "grid"}`}
        >
          {open ? (
            <X className="relative z-[2] h-4.5 w-4.5" strokeWidth={1.75} aria-hidden />
          ) : (
            <MessageCircle className="relative z-[2] h-4.5 w-4.5 text-paddy" strokeWidth={1.75} aria-hidden />
          )}
        </button>
        {onDashboard && <FocusMusic />}
      </div>
    </div>
  );
}
