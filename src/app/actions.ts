"use server";

import { revalidatePath } from "next/cache";
import { getSupabase } from "@/lib/supabase";
import { validateDeckName } from "@/lib/validation";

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
