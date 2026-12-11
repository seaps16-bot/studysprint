"use client";

import { useActionState } from "react";
import { createDeck, type FormState } from "@/app/actions";

const initialState: FormState = { error: null };

export function NewDeckForm() {
  const [state, formAction, pending] = useActionState(createDeck, initialState);

  return (
    <form action={formAction}>
      <label htmlFor="deck-name">New deck</label>
      <input
        id="deck-name"
        name="name"
        type="text"
        maxLength={80}
        placeholder="e.g. Spanish verbs"
        required
      />
      <button type="submit" disabled={pending}>
        {pending ? "Creating…" : "Create deck"}
      </button>
      {state.error && <p role="alert">{state.error}</p>}
    </form>
  );
}
