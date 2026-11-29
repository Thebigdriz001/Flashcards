/** Creates a deck. Throws if the name is empty. */
export function createDeck(name) {
  const trimmed = String(name ?? "").trim();
  if (!trimmed) throw new Error("Deck name is required");
  return {
    id: crypto.randomUUID(),
    name: trimmed,
    createdAt: new Date().toISOString(),
  };
}

/** Creates a card. Throws if either side is empty. */
export function createCard(deckId, front, back) {
  const f = String(front ?? "").trim();
  const b = String(back ?? "").trim();
  if (!f || !b) throw new Error("Both sides of the card are required");
  return {
    id: crypto.randomUUID(),
    deckId,
    front: f,
    back: b,
    createdAt: new Date().toISOString(),
  };
}
/** Returns a copy of the deck with a new name. Throws if empty. */
export function renameDeck(deck, name) {
  const trimmed = String(name ?? "").trim();
  if (!trimmed) throw new Error("Deck name is required");
  return { ...deck, name: trimmed };
}