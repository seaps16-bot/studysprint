import Link from "next/link";
import { NewDeckForm } from "@/components/new-deck-form";
import { listDecksWithCounts } from "@/lib/data";

export const dynamic = "force-dynamic";

const STEPS = [
  {
    n: "1",
    title: "Create a deck",
    text: "Group cards by subject — one deck per topic.",
  },
  {
    n: "2",
    title: "Add cards",
    text: "Question on the front, answer on the back. New cards start in box 1.",
  },
  {
    n: "3",
    title: "Study",
    text: "Weakest cards first. Got it → up a box. Missed it → back to box 1.",
  },
];

export default async function Home() {
  const decks = await listDecksWithCounts();

  return (
    <div className="space-y-8">
      <section className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">
          Flashcards that remember what you don't.
        </h1>
        <p className="text-stone-600">
          StudySprint shows your weakest cards first: a right answer moves a
          card up a box (max 5) so it comes back less often, and a wrong answer
          sends it back to box 1 so you see it again soon.
        </p>
      </section>

      <ol className="grid gap-3 sm:grid-cols-3">
        {STEPS.map((step) => (
          <li
            key={step.n}
            className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-stone-200"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-accent">
              {step.n}
            </span>
            <p className="mt-2 font-semibold">{step.title}</p>
            <p className="mt-1 text-sm text-stone-500">{step.text}</p>
          </li>
        ))}
      </ol>

      <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-stone-200">
        <NewDeckForm />
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Your decks</h2>
        {decks.length === 0 ? (
          <p className="text-stone-500">
            No decks yet — create your first deck above to get started.
          </p>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2">
            {decks.map((deck) => (
              <li key={deck.id}>
                <Link
                  href={`/decks/${deck.id}`}
                  className="block rounded-2xl bg-white p-5 shadow-sm ring-1 ring-stone-200 transition hover:ring-accent"
                >
                  <span className="text-lg font-semibold">{deck.name}</span>
                  <span className="mt-1 block text-sm text-stone-500">
                    {deck.card_count} {deck.card_count === 1 ? "card" : "cards"}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
