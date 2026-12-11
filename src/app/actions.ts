"use server";

import { revalidatePath } from "next/cache";
import { getSupabase } from "@/lib/supabase";
import { validateCard, validateDeckName } from "@/lib/validation";

export type FormState = { error: string | null };

export async function createDeck(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const name = String(formData.get("name") ?? "");

  const result = validateDeckName(name);
  if (!result.ok) return { error: result.error };

  const { error } = await getSupabase()
    .from("decks")
    .insert({ name: name.trim() });
  if (error) return { error: "Could not save the deck. Please try again." };

  revalidatePath("/");
  return { error: null };
}

export async function addCard(
  deckId: string,
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const front = String(formData.get("front") ?? "");
  const back = String(formData.get("back") ?? "");

  const result = validateCard({ front, back });
  if (!result.ok) return { error: result.error };

  const { error } = await getSupabase()
    .from("cards")
    .insert({ deck_id: deckId, front: front.trim(), back: back.trim(), box: 1 });
  if (error) return { error: "Could not save the card. Please try again." };

  revalidatePath(`/decks/${deckId}`);
  revalidatePath("/");
  return { error: null };
}
