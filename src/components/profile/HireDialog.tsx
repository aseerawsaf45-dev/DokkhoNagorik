"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CheckCircle2, X } from "lucide-react";
import { mockStore } from "@/lib/mockStore";

const KINDS = ["Job offer", "Freelance project", "Internship", "Just a question"] as const;

const input =
  "h-11 w-full rounded-xl bg-white px-4 text-[15px] text-ink ring-1 ring-inset ring-ink/15 focus:outline-none focus:ring-2 focus:ring-paddy";

/** Talent hunt: a business or recruiter sends a hire or contact request to a profile. */
export function HireDialog({ talent, onClose }: { talent: { id: string; name: string }; onClose: () => void }) {
  const firstName = talent.name.split(" ")[0];
  const [kind, setKind] = useState<(typeof KINDS)[number]>("Job offer");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const firstField = useRef<HTMLInputElement>(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    firstField.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onCloseRef.current();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      opener?.focus?.();
    };
  }, []);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "").trim();
    const org = String(f.get("org") ?? "").trim();
    const contact = String(f.get("contact") ?? "").trim();
    const message = String(f.get("message") ?? "").trim();
    if (!name || !contact || message.length < 10) {
      setError("Add your name, a way to reach you, and a message of at least 10 characters.");
      return;
    }
    mockStore.addNotification({
      userId: talent.id,
      title: `${kind} from ${name}${org ? `, ${org}` : ""}`,
      message: `${message.slice(0, 280)} Reply to: ${contact}`,
      type: "match",
      link: "/notifications",
    });
    setSent(true);
  };

  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4">
      <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={onClose} aria-hidden />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="hire-title"
        className="relative w-full max-w-[520px] max-h-[90vh] overflow-y-auto rounded-[24px] bg-field p-6 sm:p-8 shadow-2xl text-ink"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full hover:bg-ink/5 cursor-pointer"
        >
          <X className="h-5 w-5" aria-hidden />
        </button>

        {sent ? (
          <div className="py-6 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-paddy" aria-hidden />
            <h2 id="hire-title" className="mt-4 font-display type-semicondensed text-[28px] font-semibold">
              Request sent
            </h2>
            <p className="mt-2 text-[15.5px] text-ink-soft">
              {firstName} will see it in their notifications and reply to you directly.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="press mt-6 inline-flex h-11 items-center rounded-full bg-paddy px-6 text-[14.5px] font-semibold text-white hover:bg-paddy-deep cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <h2 id="hire-title" className="font-display type-semicondensed text-[28px] leading-tight font-semibold pr-10">
              Hire or contact {firstName}
            </h2>
            <p className="mt-1.5 text-[14.5px] text-ink-soft">
              Your request goes straight to {firstName}. Contact details stay private until they reply.
            </p>

            <fieldset className="mt-5">
              <legend className="mb-2 text-[14px] font-medium">What is it about?</legend>
              <div className="flex flex-wrap gap-2">
                {KINDS.map((k) => (
                  <button
                    key={k}
                    type="button"
                    aria-pressed={kind === k}
                    onClick={() => setKind(k)}
                    className={`h-9 rounded-full px-4 text-[13.5px] font-medium ring-1 ring-inset cursor-pointer ${
                      kind === k ? "bg-paddy text-white ring-paddy" : "bg-white text-ink-soft ring-ink/15 hover:ring-ink/40"
                    }`}
                  >
                    {k}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block">
                <span className="mb-1.5 block text-[14px] font-medium">Your name</span>
                <input ref={firstField} name="name" autoComplete="name" className={input} />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-[14px] font-medium">
                  Company <span className="font-normal text-ink-muted">(optional)</span>
                </span>
                <input name="org" autoComplete="organization" className={input} />
              </label>
            </div>
            <label className="mt-3 block">
              <span className="mb-1.5 block text-[14px] font-medium">Email or phone</span>
              <input name="contact" className={input} />
            </label>
            <label className="mt-3 block">
              <span className="mb-1.5 block text-[14px] font-medium">Message</span>
              <textarea
                name="message"
                rows={4}
                placeholder={`Hi ${firstName}, we're looking for someone to…`}
                className="w-full rounded-xl bg-white px-4 py-3 text-[15px] text-ink ring-1 ring-inset ring-ink/15 focus:outline-none focus:ring-2 focus:ring-paddy"
              />
            </label>
            {error && (
              <p role="alert" className="mt-3 text-[14px] font-medium text-shapla">
                {error}
              </p>
            )}
            <button
              type="submit"
              className="press mt-5 inline-flex h-12 w-full items-center justify-center rounded-full bg-paddy text-[15px] font-semibold text-white hover:bg-paddy-deep cursor-pointer"
            >
              Send request
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
