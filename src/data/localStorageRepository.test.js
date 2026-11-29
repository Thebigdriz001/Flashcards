import { describe, it, expect, beforeEach } from "vitest";
import { LocalStorageRepository } from "./localStorageRepository.js";
import { createDeck, createCard } from "./models.js";

function fakeStorage() {
  const map = new Map();
  return {
    getItem: (k) => map.get(k) ?? null,
    setItem: (k, v) => map.set(k, v),
  };
}

describe("LocalStorageRepository", () => {
  let repo;
  beforeEach(() => {
    repo = new LocalStorageRepository(fakeStorage());
  });

  it("saves and lists decks", () => {
    repo.saveDeck(createDeck("Biology"));
    expect(repo.getDecks()).toHaveLength(1);
    expect(repo.getDecks()[0].name).toBe("Biology");
  });

  it("deleting a deck also deletes its cards", () => {
    const deck = createDeck("Biology");
    repo.saveDeck(deck);
    repo.saveCard(createCard(deck.id, "DNA", "Genetic material"));
    repo.deleteDeck(deck.id);
    expect(repo.getCards(deck.id)).toHaveLength(0);
  });

  it("rejects an empty deck name", () => {
    expect(() => createDeck("   ")).toThrow();
  });
});