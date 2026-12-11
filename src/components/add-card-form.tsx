"use client";

import { useActionState } from "react";
import { addCard, type FormState } from "@/app/actions";

const initialState: FormState = { error: null };

export function AddCardForm({ deckId }: { deckId: string }) {
  const boundAddCard = addCard.bind(null, deckId);
  const [state, formAction, pending] = useActionState(
    boundAddCard,
    initialState
  );

  return (
    <form action={formAction}>
      <div>
        <label htmlFor="card-front">Front (question)</label>
        <textarea
          id="card-front"
          name="front"
          maxLength={200}
          rows={2}
          placeholder="e.g. What is the capital of France?"
          required
        />
      </div>
      <div>
        <label htmlFor="card-back">Back (answer)</label>
        <textarea
          id="card-back"
          name="back"
          maxLength={200}
          rows={2}
          placeholder="e.g. Paris"
          required
        />
      </div>
      <button type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save card"}
      </button>
      {state.error && <p role="alert">{state.error}</p>}
    </form>
  );
}
