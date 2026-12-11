"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { answerCard, getStudyQueue } from "@/app/actions";
import { applyAnswer } from "@/lib/leitner";
import type { Card } from "@/lib/types";

type LastResult = { correct: boolean; fromBox: number; toBox: number };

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
  const [lastResult, setLastResult] = useState<LastResult | null>(null);
  const [pending, startTransition] = useTransition();

  const current = queue[0] ?? null;

  function answer(correct: boolean) {
    if (!current || pending) return;
    const card = current;
    startTransition(async () => {
      await answerCard(card.id, deckId, correct);
      setLastResult({
        correct,
        fromBox: card.box,
        toBox: applyAnswer(card.box, correct),
      });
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
      setLastResult(null);
    });
  }

  if (!current) {
    if (total === 0) {
      return (
        <div className="rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-stone-200">
          <p className="text-stone-500">This deck has no cards yet.</p>
          <Link
            href={`/decks/${deckId}`}
            className="mt-4 inline-block rounded-xl bg-accent px-4 py-2 font-semibold text-white transition hover:bg-indigo-700"
          >
            Add some cards first
          </Link>
        </div>
      );
    }
    return (
      <div className="rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-stone-200">
        <p className="text-2xl font-bold">Session complete — nice work!</p>
        <p className="mt-2 text-stone-600">
          You answered {total} {total === 1 ? "card" : "cards"}. Cards you got
          right moved up a box and will come back less often; anything you
          missed is back in box 1 and will appear first next session.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            onClick={restart}
            disabled={pending}
            className="rounded-xl bg-accent px-4 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-50"
          >
            {pending ? "Loading…" : "Study again"}
          </button>
          <Link
            href={`/decks/${deckId}`}
            className="rounded-xl px-4 py-3 font-semibold text-accent ring-1 ring-accent transition hover:bg-indigo-50"
          >
            Back to deck
          </Link>
        </div>
      </div>
    );
  }

  const position = total - queue.length + 1;
  const answered = position - 1;

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm text-stone-500">
          <span>
            Card {position} of {total}
          </span>
          <span>box {current.box} of 5</span>
        </div>
        <div className="h-1.5 rounded-full bg-stone-200">
          <div
            className="h-1.5 rounded-full bg-accent transition-all"
            style={{ width: `${(answered / total) * 100}%` }}
          />
        </div>
        <p className="text-sm text-stone-500">
          Read the question, say the answer, then flip the card.{" "}
          <span className="font-medium text-green-700">Got it</span> moves the
          card up a box;{" "}
          <span className="font-medium text-red-700">Missed it</span> sends it
          back to box 1.
        </p>
      </div>

      {lastResult && (
        <p
          role="status"
          className={`rounded-xl px-4 py-2 text-sm font-medium ${
            lastResult.correct
              ? "bg-green-50 text-green-700"
              : "bg-red-50 text-red-700"
          }`}
        >
          {lastResult.correct
            ? `✓ Correct — that card moved from box ${lastResult.fromBox} to box ${lastResult.toBox}. It will come back less often.`
            : `✗ Missed — that card went back to box 1. You will see it again soon.`}
        </p>
      )}

      <div className="flip-scene" aria-live="polite">
        <div className={`flip-inner relative min-h-64 ${revealed ? "flipped" : ""}`}>
          <div className="flip-face absolute inset-0 flex items-center justify-center rounded-3xl bg-white p-8 shadow-md ring-1 ring-stone-200">
            <p className="text-center text-2xl font-semibold leading-relaxed">
              {current.front}
            </p>
          </div>
          <div className="flip-face flip-back absolute inset-0 flex items-center justify-center rounded-3xl bg-accent p-8 shadow-md">
            <p className="text-center text-2xl font-semibold leading-relaxed text-white">
              {current.back}
            </p>
          </div>
        </div>
      </div>

      {revealed ? (
        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            onClick={() => answer(true)}
            disabled={pending}
            className="flex-1 rounded-xl bg-green-600 px-4 py-3 text-lg font-semibold text-white transition hover:bg-green-700 disabled:opacity-50"
          >
            Got it
          </button>
          <button
            onClick={() => answer(false)}
            disabled={pending}
            className="flex-1 rounded-xl bg-red-600 px-4 py-3 text-lg font-semibold text-white transition hover:bg-red-700 disabled:opacity-50"
          >
            Missed it
          </button>
        </div>
      ) : (
        <button
          onClick={() => setRevealed(true)}
          className="w-full rounded-xl bg-accent px-4 py-3 text-lg font-semibold text-white transition hover:bg-indigo-700"
        >
          Show answer
        </button>
      )}
    </div>
  );
}
