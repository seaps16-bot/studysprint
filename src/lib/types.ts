export type Deck = {
  id: string;
  name: string;
  created_at: string;
};

export type Card = {
  id: string;
  deck_id: string;
  front: string;
  back: string;
  box: number;
  created_at: string;
};

export type DeckWithCount = Deck & { card_count: number };

export type ValidationResult = { ok: true } | { ok: false; error: string };
