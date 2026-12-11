import Link from "next/link";
import { NewDeckForm } from "@/components/new-deck-form";
import { listDecksWithCounts } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function Home() {
  const decks = await listDecksWithCounts();

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold tracking-tight">Your decks</h1>

      <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-stone-200">
        <NewDeckForm />
      </section>

      {decks.length === 0 ? (
        <p className="text-stone-500">
          No decks yet. Create your first deck above.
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
    </div>
  );
}
