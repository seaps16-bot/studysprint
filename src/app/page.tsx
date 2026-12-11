import Link from "next/link";
import { NewDeckForm } from "@/components/new-deck-form";
import { listDecksWithCounts } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function Home() {
  const decks = await listDecksWithCounts();

  return (
    <div>
      <h1>Your decks</h1>

      <NewDeckForm />

      {decks.length === 0 ? (
        <p>No decks yet. Create your first deck above.</p>
      ) : (
        <ul>
          {decks.map((deck) => (
            <li key={deck.id}>
              <Link href={`/decks/${deck.id}`}>{deck.name}</Link> —{" "}
              {deck.card_count} {deck.card_count === 1 ? "card" : "cards"}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
