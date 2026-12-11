"use client";

import { useActionState } from "react";
import { createDeck, type FormState } from "@/app/actions";

const initialState: FormState = { error: null, success: null };

export function NewDeckForm() {
  const [state, formAction, pending] = useActionState(createDeck, initialState);

  return (
    <form action={formAction} className="space-y-3">
      <label htmlFor="deck-name" className="block text-sm font-medium">
        New deck
      </label>
      <div className="flex gap-2">
        <input
          id="deck-name"
          name="name"
          type="text"
          maxLength={80}
          placeholder="e.g. Spanish verbs"
          required
          className="w-full rounded-xl border border-stone-300 bg-paper px-3 py-2 text-base focus:border-accent focus:outline-none"
        />
        <button
          type="submit"
          disabled={pending}
          className="shrink-0 rounded-xl bg-accent px-4 py-2 font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-50"
        >
          {pending ? "Creating…" : "Create"}
        </button>
      </div>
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
