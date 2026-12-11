"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { answerCard, getStudyQueue } from "@/app/actions";
import type { Card } from "@/lib/types";

export function StudySession({
  deckId,
  initialQueue,
}: {
  deckId: string;
  initialQueue: Card[];
}) {
  const [queue, setQueue] = useState<Card[]>(initialQueue);
  const [total, setTotal] = useState(initialQueue.length);
  const [revealed, setRevealed] = useState(false);
  const [pending, startTransition] = useTransition();

  const current = queue[0] ?? null;

  function answer(correct: boolean) {
    if (!current || pending) return;
    const card = current;
    startTransition(async () => {
      await answerCard(card.id, deckId, correct);
      setQueue((q) => q.slice(1));
      setRevealed(false);
    });
  }

  function restart() {
    startTransition(async () => {
      const fresh = await getStudyQueue(deckId);
      setQueue(fresh);
      setTotal(fresh.length);
      setRevealed(false);
    });
  }

  if (!current) {
    if (total === 0) {
      return (
        <div>
          <p>This deck has no cards yet.</p>
          <Link href={`/decks/${deckId}`}>Add some cards first</Link>
        </div>
      );
    }
    return (
      <div>
        <p>Session complete — nice work!</p>
        <button onClick={restart} disabled={pending}>
          {pending ? "Loading…" : "Study again"}
        </button>{" "}
        <Link href={`/decks/${deckId}`}>Back to deck</Link>
      </div>
    );
  }

  const position = total - queue.length + 1;

  return (
    <div>
      <p>
        Card {position} of {total} · box {current.box}
      </p>

      <section aria-live="polite">
        <p>{current.front}</p>
        {revealed && <p>{current.back}</p>}
      </section>

      {revealed ? (
        <div>
          <button onClick={() => answer(true)} disabled={pending}>
            Got it
          </button>
          <button onClick={() => answer(false)} disabled={pending}>
            Missed it
          </button>
        </div>
      ) : (
        <button onClick={() => setRevealed(true)}>Show answer</button>
      )}
    </div>
  );
}
