import type { SkillSoftware, SoftwareStage } from "@/lib/roadmaps";

const STAGES: { key: SoftwareStage; title: string; hint: string }[] = [
  { key: "start", title: "Start with", hint: "Free or simple, good for your first projects" },
  { key: "grow", title: "Grow into", hint: "Once the basics feel easy" },
  { key: "pro", title: "Professional level", hint: "What studios and experienced freelancers use" },
];

/** The software a skill teaches, laid out from first tool to professional level. */
export function SoftwareLadder({ software }: { software: SkillSoftware[] }) {
  const stages = STAGES.filter((s) => software.some((x) => x.stage === s.key));
  return (
    <section aria-labelledby="software-h" data-reveal className="glass-strong mb-10 rounded-[28px] p-6 sm:p-8">
      <div className="relative z-[2]">
        <h2 id="software-h" className="text-[15px] font-semibold">
          Software you&apos;ll learn
        </h2>
        <p className="mt-1 text-[14.5px] text-ink-muted">
          From basic to professional. You don&apos;t need paid software to start.
        </p>
        <ol className={`mt-5 grid grid-cols-1 gap-4 ${stages.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
          {stages.map((s, n) => (
            <li key={s.key} className="rounded-[20px] bg-white/60 p-4 ring-1 ring-inset ring-ink/10">
              <p className="flex items-center gap-2 text-[14px] font-semibold text-ink">
                <span aria-hidden className="grid h-6 w-6 place-items-center rounded-full bg-paddy text-[12px] text-field">
                  {n + 1}
                </span>
                {s.title}
              </p>
              <p className="mt-1 text-[13px] text-ink-muted">{s.hint}</p>
              <ul className="mt-3 space-y-2.5">
                {software
                  .filter((x) => x.stage === s.key)
                  .map((x) => (
                    <li key={x.name}>
                      <span className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[15px] font-medium text-ink">{x.name}</span>
                        {x.free && (
                          <span className="rounded-full bg-paddy-wash px-2 py-0.5 text-[11.5px] font-medium text-paddy">Free</span>
                        )}
                        {x.phone && (
                          <span className="rounded-full bg-ink/5 px-2 py-0.5 text-[11.5px] font-medium text-ink-soft">Phone</span>
                        )}
                      </span>
                      <span className="block text-[13.5px] leading-snug text-ink-soft">{x.use}</span>
                    </li>
                  ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
