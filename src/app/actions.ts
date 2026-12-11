"use server";

import { revalidatePath } from "next/cache";
import { applyAnswer, sortForStudy } from "@/lib/leitner";
import { getSupabase } from "@/lib/supabase";
import type { Card } from "@/lib/types";
import { validateCard, validateDeckName } from "@/lib/validation";

export type FormState = { error: string | null; success: string | null };

export async function createDeck(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const name = String(formData.get("name") ?? "");

  const result = validateDeckName(name);
  if (!result.ok) return { error: result.error, success: null };

  const { error } = await getSupabase()
    .from("decks")
    .insert({ name: name.trim() });
  if (error)
    return { error: "Could not save the deck. Please try again.", success: null };

  revalidatePath("/");
  return {
    error: null,
    success: `Deck "${name.trim()}" created. Open it and add your first cards.`,
  };
}

export async function addCard(
  deckId: string,
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const front = String(formData.get("front") ?? "");
  const back = String(formData.get("back") ?? "");

  const result = validateCard({ front, back });
  if (!result.ok) return { error: result.error, success: null };

  const { error } = await getSupabase()
    .from("cards")
    .insert({ deck_id: deckId, front: front.trim(), back: back.trim(), box: 1 });
  if (error)
    return { error: "Could not save the card. Please try again.", success: null };

  revalidatePath(`/decks/${deckId}`);
  revalidatePath("/");
  return {
    error: null,
    success: "Card added to box 1 — it will be shown first when you study.",
  };
}

export async function answerCard(
  cardId: string,
  deckId: string,
  correct: boolean
): Promise<void> {
  const supabase = getSupabase();

  const { data: existing, error: readError } = await supabase
    .from("cards")
    .select("box")
    .eq("id", cardId)
    .single();
  if (readError || !existing) return;

  const newBox = applyAnswer(existing.box, correct);
  await supabase.from("cards").update({ box: newBox }).eq("id", cardId);

  revalidatePath(`/decks/${deckId}`);
}

export async function getStudyQueue(deckId: string): Promise<Card[]> {
  const { data, error } = await getSupabase()
    .from("cards")
    .select("id, deck_id, front, back, box, created_at")
    .eq("deck_id", deckId);
  if (error) return [];
  return sortForStudy(data ?? []);
}
