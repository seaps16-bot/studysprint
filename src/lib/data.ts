import { getSupabase } from "./supabase";
import type { DeckWithCount } from "./types";

// Server-only data access. Called from server components and server actions.
export async function listDecksWithCounts(): Promise<DeckWithCount[]> {
  const supabase = getSupabase();

  const { data: decks, error: decksError } = await supabase
    .from("decks")
    .select("id, name, created_at")
    .order("created_at", { ascending: false });
  if (decksError) throw new Error(decksError.message);

  const { data: cards, error: cardsError } = await supabase
    .from("cards")
    .select("deck_id");
  if (cardsError) throw new Error(cardsError.message);

  const counts = new Map<string, number>();
  for (const card of cards ?? []) {
    counts.set(card.deck_id, (counts.get(card.deck_id) ?? 0) + 1);
  }

  return (decks ?? []).map((deck) => ({
    ...deck,
    card_count: counts.get(deck.id) ?? 0,
  }));
}
