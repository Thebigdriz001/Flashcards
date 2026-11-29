const KEY = "flashcards:v1";

function emptyData() {
  return { decks: [], cards: [], sessions: [] };
}

function upsert(list, item) {
  const i = list.findIndex((x) => x.id === item.id);
  if (i === -1) list.push(item);
  else list[i] = item;
}

export class LocalStorageRepository {
  constructor(storage = globalThis.localStorage) {
    this.storage = storage;
  }

  #read() {
    try {
      const raw = this.storage.getItem(KEY);
      return raw ? { ...emptyData(), ...JSON.parse(raw) } : emptyData();
    } catch {
      return emptyData();
    }
  }

  #write(data) {
    this.storage.setItem(KEY, JSON.stringify(data));
  }

  getDecks() {
    return this.#read().decks;
  }

  saveDeck(deck) {
    const data = this.#read();
    upsert(data.decks, deck);
    this.#write(data);
  }

  deleteDeck(id) {
    const data = this.#read();
    data.decks = data.decks.filter((d) => d.id !== id);
    data.cards = data.cards.filter((c) => c.deckId !== id);
    data.sessions = data.sessions.filter((s) => s.deckId !== id);
    this.#write(data);
  }

  getCards(deckId) {
    return this.#read().cards.filter((c) => c.deckId === deckId);
  }

  saveCard(card) {
    const data = this.#read();
    upsert(data.cards, card);
    this.#write(data);
  }

  deleteCard(id) {
    const data = this.#read();
    data.cards = data.cards.filter((c) => c.id !== id);
    this.#write(data);
  }
}