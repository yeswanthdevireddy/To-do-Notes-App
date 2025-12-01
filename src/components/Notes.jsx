import { useState } from "react";
import "./Notes.css";

export default function Notes() {
  const [content, setContent] = useState("");
  const [notes, setNotes] = useState([]);

  function addNote() {
    if (!content.trim()) return;

    const newNote = { id: Date.now(), content };
    setNotes([...notes, newNote]);
    setContent("");
  }

  return (
    <div className="notes-box">
      <h2 className="heading">🗒️ Notes</h2>

      <textarea
        className="note-input"
        rows="4"
        placeholder="Write your thoughts..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <button className="save-btn" onClick={addNote}>
        Save Note
      </button>

      <div className="notes-list">
        {notes.map((n) => (
          <div className="note-item" key={n.id}>
            {n.content}
          </div>
        ))}
      </div>
    </div>
  );
}
