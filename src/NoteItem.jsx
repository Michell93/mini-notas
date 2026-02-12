import React from "react";

function NoteItem({ note, deleteNote }) {
  return (
    <li className="item">
      <span>{note.text}</span>
      <button onClick={() => deleteNote(note.id)} className="delete">
        Excluir
      </button>
    </li>
  );
}

export default NoteItem;
