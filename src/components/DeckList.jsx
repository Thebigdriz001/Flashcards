import { useState } from "react";
import DeckItem from "./DeckItem.jsx";

export default function DeckList({ decks, onAdd, onRename, onDelete }) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    try {
      onAdd(name);
      setName("");
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section aria-labelledby="decks-heading">
      <h2 id="decks-heading">My decks</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="new-deck">New deck name</label>
        <input
          id="new-deck"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit">Add deck</button>
      </form>
      {error && <p role="alert" className="error">{error}</p>}
      {decks.length === 0 ? (
        <p>No decks yet. Create your first one above.</p>
      ) : (
        <ul className="deck-list">
          {decks.map((deck) => (
            <DeckItem
              key={deck.id}
              deck={deck}
              onRename={onRename}
              onDelete={onDelete}
            />
          ))}
        </ul>
      )}
    </section>
  );
}