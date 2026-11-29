import { useState } from "react";

export default function DeckItem({ deck, onRename, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(deck.name);
  const [error, setError] = useState("");

  function save(event) {
    event.preventDefault();
    try {
      onRename(deck.id, name);
      setEditing(false);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  function cancel() {
    setEditing(false);
    setName(deck.name);
    setError("");
  }

  function remove() {
    if (window.confirm(`Delete "${deck.name}" and all its cards?`)) {
      onDelete(deck.id);
    }
  }

  if (editing) {
    return (
      <li>
        <form onSubmit={save}>
          <label htmlFor={`rename-${deck.id}`}>Deck name</label>
          <input
            id={`rename-${deck.id}`}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button type="submit">Save</button>
          <button type="button" onClick={cancel}>Cancel</button>
        </form>
        {error && <p role="alert" className="error">{error}</p>}
      </li>
    );
  }

  return (
    <li>
      <span className="deck-name">{deck.name}</span>
      <button onClick={() => setEditing(true)} aria-label={`Rename ${deck.name}`}>
        Rename
      </button>
      <button onClick={remove} aria-label={`Delete ${deck.name}`}>
        Delete
      </button>
    </li>
  );
}