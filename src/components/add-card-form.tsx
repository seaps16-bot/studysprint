"use client";

import { useActionState } from "react";
import { addCard, type FormState } from "@/app/actions";

const initialState: FormState = { error: null, success: null };

const fieldClass =
  "w-full rounded-xl border border-stone-300 bg-paper px-3 py-2 text-base focus:border-accent focus:outline-none";

export function AddCardForm({ deckId }: { deckId: string }) {
  const boundAddCard = addCard.bind(null, deckId);
  const [state, formAction, pending] = useActionState(
    boundAddCard,
    initialState
  );

  return (
    <form action={formAction} className="space-y-4">
      <div className="space-y-1">
        <label htmlFor="card-front" className="block text-sm font-medium">
          Front (question)
        </label>
        <textarea
          id="card-front"
          name="front"
          maxLength={200}
          rows={2}
          placeholder="e.g. What is the capital of France?"
          required
          className={fieldClass}
        />
      </div>
      <div className="space-y-1">
        <label htmlFor="card-back" className="block text-sm font-medium">
          Back (answer)
        </label>
        <textarea
          id="card-back"
          name="back"
          maxLength={200}
          rows={2}
          placeholder="e.g. Paris"
          required
          className={fieldClass}
        />
      </div>
      <button
        type="submit"
        disabled={pending}
        className="rounded-xl bg-accent px-4 py-2 font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-50"
      >
        {pending ? "Saving…" : "Save card"}
      </button>
      {state.error && (
        <p role="alert" className="text-sm text-red-600">
          {state.error}
        </p>
      )}
      {state.success && (
        <p role="status" className="text-sm font-medium text-green-700">
          ✓ {state.success}
        </p>
      )}
    </form>
  );
}
