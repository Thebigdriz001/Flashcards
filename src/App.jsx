import { useState } from "react";
import { LocalStorageRepository } from "./data/localStorageRepository.js";
import { createDeck, renameDeck } from "./data/models.js";
import DeckList from "./components/DeckList.jsx";

const repo = new LocalStorageRepository();

function App() {
  const [decks, setDecks] = useState(() => repo.getDecks());

  function addDeck(name) {
    repo.saveDeck(createDeck(name));
    setDecks(repo.getDecks());
  }

  function rename(id, name) {
    const deck = decks.find((d) => d.id === id);
    repo.saveDeck(renameDeck(deck, name));
    setDecks(repo.getDecks());
  }

  function removeDeck(id) {
    repo.deleteDeck(id);
    setDecks(repo.getDecks());
  }

  return (
    <main>
      <h1>Flashcards</h1>
      <DeckList
        decks={decks}
        onAdd={addDeck}
        onRename={rename}
        onDelete={removeDeck}
      />
    </main>
  );
}

export default App;