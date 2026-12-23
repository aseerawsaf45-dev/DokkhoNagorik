"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { leaveFirstMessage } from "@/lib/guestTalk";

const STARTERS = ["আমি ছাত্র, অবসরে আয় করতে চাই", "কোন স্কিল শিখব বুঝতে পারছি না", "I want to change my career"];

/** The homepage's first step: write one line and the conversation starts. */
export function HeroTalk() {
  const router = useRouter();
  const [text, setText] = useState("");
  const start = (t: string) => {
    if (t.trim()) leaveFirstMessage(t.trim());
    router.push("/talk");
  };
  return (
    <div className="max-w-[560px]">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          start(text);
        }}
        className="rounded-[24px] bg-white p-3 ring-1 ring-ink/15 focus-within:ring-2 focus-within:ring-paddy"
      >
        <label htmlFor="hero-talk" className="sr-only">
          Tell Dokkho AI about yourself
        </label>
        <textarea
          id="hero-talk"
          rows={2}
          maxLength={2000}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              start(text);
            }
          }}
          placeholder="আপনি এখন কী করছেন, কী করতে চান? Write in Bangla or English."
          className="w-full resize-none bg-transparent px-3 py-2 text-[16px] leading-relaxed focus:outline-none"
        />
        <div className="flex items-center justify-between gap-3 pl-3">
          <p className="text-[13.5px] text-ink-muted">No account needed to chat</p>
          <button type="submit" className="press inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full bg-paddy px-5 text-[15px] font-semibold text-white hover:bg-paddy-deep">
            Talk to the AI <ArrowRight className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </form>
      <div className="mt-3 flex flex-wrap gap-2">
        {STARTERS.map((s) => (
          <button key={s} type="button" onClick={() => start(s)} className="press min-h-10 cursor-pointer rounded-full bg-white/70 px-3.5 text-[14px] font-medium ring-1 ring-inset ring-paddy/35 hover:bg-paddy-wash">
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
