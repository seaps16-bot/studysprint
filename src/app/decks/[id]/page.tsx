import Link from "next/link";
import { notFound } from "next/navigation";
import { AddCardForm } from "@/components/add-card-form";
import { getDeck, listCards } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function DeckPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const deck = await getDeck(id);
  if (!deck) notFound();

  const cards = await listCards(id);

  return (
    <div className="space-y-8">
      <p>
        <Link href="/" className="text-sm text-stone-500 hover:text-accent">
          ← All decks
        </Link>
      </p>

      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-3xl font-bold tracking-tight">{deck.name}</h1>
          {cards.length > 0 && (
            <Link
              href={`/decks/${deck.id}/study`}
              className="rounded-xl bg-accent px-4 py-2 font-semibold text-white transition hover:bg-indigo-700"
            >
              Study this deck →
            </Link>
          )}
        </div>
        <p className="text-stone-600">
          {cards.length === 0
            ? "Add your first card below — you need at least one card to start studying."
            : "Add more cards below, or hit Study this deck. Weakest cards (lowest box) are shown first."}
        </p>
      </div>

      <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-stone-200">
        <AddCardForm deckId={deck.id} />
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Cards ({cards.length})</h2>
        <p className="text-sm text-stone-500">
          <span className="font-semibold text-accent">B1</span> = new or weak,
          shown first · <span className="font-semibold text-accent">B5</span> =
          mastered, shown last. Right answer = up one box, wrong answer = back
          to B1.
        </p>
        {cards.length === 0 ? (
          <p className="text-stone-500">No cards yet.</p>
        ) : (
          <ul className="space-y-2">
            {cards.map((card) => (
              <li
                key={card.id}
                className="flex items-center justify-between gap-3 rounded-xl bg-white px-4 py-3 shadow-sm ring-1 ring-stone-200"
              >
                <span className="text-base">{card.front}</span>
                <span
                  title={`Box ${card.box} of 5`}
                  className="shrink-0 rounded-full bg-indigo-100 px-2 py-0.5 text-xs font-semibold text-accent"
                >
                  B{card.box}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
