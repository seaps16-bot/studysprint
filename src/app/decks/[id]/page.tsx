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
    <div>
      <p>
        <Link href="/">← All decks</Link>
      </p>
      <h1>{deck.name}</h1>

      {cards.length > 0 && (
        <p>
          <Link href={`/decks/${deck.id}/study`}>Study this deck →</Link>
        </p>
      )}

      <AddCardForm deckId={deck.id} />

      <h2>Cards ({cards.length})</h2>
      {cards.length === 0 ? (
        <p>No cards yet. Add your first card above.</p>
      ) : (
        <ul>
          {cards.map((card) => (
            <li key={card.id}>
              {card.front} <span>· box {card.box}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
