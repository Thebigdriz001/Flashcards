import { describe, it, expect } from "vitest";
import { createDeck, renameDeck, createCard } from "./models.js";

describe("models", () => {
  it("renames a deck without changing its id", () => {
    const deck = createDeck("Bio");
    const renamed = renameDeck(deck, "  Biology ");
    expect(renamed.name).toBe("Biology");
    expect(renamed.id).toBe(deck.id);
  });

  it("rejects an empty new name", () => {
    expect(() => renameDeck(createDeck("Bio"), " ")).toThrow();
  });

  it("rejects a card with an empty side", () => {
    expect(() => createCard("d1", "Question", "")).toThrow();
  });
});