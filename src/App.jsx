import React, { useState } from "react";
import NoteForm from "./NoteForm.jsx";
import NoteList from "./NoteList.jsx";
import "./App.css";

function App() {
  const [notes, setNotes] = useState([]);

  const addNote = (text) => {
    const newNote = { id: Date.now(), text };
    setNotes([...notes, newNote]);
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  return (
    <div className="container">
      <h1>Mini App de Notas</h1>
      <NoteForm addNote={addNote} />
      <NoteList notes={notes} deleteNote={deleteNote} />
    </div>
  );
}

export default App;
