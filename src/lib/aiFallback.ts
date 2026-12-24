// Keeps the AI answering when one Gemini model is busy. A busy, broken or withdrawn model is replaced
// by the next one at once. A model that is only slow keeps going while the next one starts too, and
// the first answer wins. Models that just failed are tried last for a short while.

type Options<T> = {
  /** Best first. */
  models: string[];
  start: (model: string, signal: AbortSignal) => Promise<T>;
  signal?: AbortSignal;
  /** How long to wait for an answer before asking the next model too. */
  slowAfter: number;
  /** Everything stops after this long. */
  giveUpAfter?: number;
  /** Wait before the one extra try, when every model has failed. */
  lastWait?: number;
};

const restUntil = new Map<string, number>();
const rest = (model: string, ms: number) => restUntil.set(model, Math.max(restUntil.get(model) ?? 0, Date.now() + ms));
export const forgetFailures = () => restUntil.clear();

const statusOf = (e: unknown) => Number((e as { status?: unknown } | null)?.status) || 0;

export function firstAnswer<T>({ models, start, signal, slowAfter, giveUpAfter = 90_000, lastWait = 1500 }: Options<T>): Promise<T> {
  const resting = (m: string) => (restUntil.get(m) ?? 0) > Date.now();
  const order = [...models.filter((m) => !resting(m)), ...models.filter(resting)];
  const queue = [...order, order[order.length - 1]]; // the last model gets one more try

  return new Promise<T>((resolve, reject) => {
    const running = new Map<AbortController, string>();
    let next = 0;
    let over = false;
    let waiting = false;
    let failure: unknown;
    let slow: ReturnType<typeof setTimeout> | undefined;

    const finish = (end: () => void, keep?: AbortController) => {
      if (over) return;
      over = true;
      clearTimeout(slow);
      clearTimeout(limit);
      signal?.removeEventListener("abort", onAbort);
      for (const c of running.keys()) if (c !== keep) c.abort();
      end();
    };
    const onAbort = () => finish(() => reject(signal?.reason ?? new Error("Stopped")));
    const limit = setTimeout(() => finish(() => reject(failure ?? new Error("The AI took too long"))), giveUpAfter);

    const launch = () => {
      if (over || next >= queue.length) return;
      const model = queue[next++];
      const control = new AbortController();
      running.set(control, model);
      clearTimeout(slow);
      // The extra try is only for failures, so slowness never starts it.
      if (next < order.length) slow = setTimeout(launch, slowAfter);
      const linked = signal ? AbortSignal.any([signal, control.signal]) : control.signal;
      Promise.resolve()
        .then(() => start(model, linked))
        .then(
          (value) => {
            // Anything asked earlier and still silent was too slow: let others skip it for a moment.
            for (const [c, m] of running) if (c !== control && m !== model) rest(m, 30_000);
            finish(() => resolve(value), control);
          },
          (e) => {
            running.delete(control);
            if (over) return;
            const status = statusOf(e);
            // A refused key or a request the main model calls wrong won't get better elsewhere.
            if (status === 401 || status === 403 || (status === 400 && model === models[0])) return finish(() => reject(e));
            if (statusOf(failure) !== 429) failure = e;
            console.warn("AI model failed", model, status || (e as Error)?.name);
            rest(model, status === 404 ? 600_000 : 30_000);
            if (next < order.length) return launch();
            if (running.size || waiting) return;
            if (next < queue.length) {
              waiting = true;
              setTimeout(() => {
                waiting = false;
                launch();
              }, lastWait);
            } else finish(() => reject(failure));
          }
        );
    };

    if (signal?.aborted) return onAbort();
    signal?.addEventListener("abort", onAbort, { once: true });
    launch();
  });
}
