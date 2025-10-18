// import type { Note } from "../noteForm/NoteForm";
import styles from "./NoteList.module.css";

// import type { FormAction } from "../noteForm/NoteForm";

import { useNoteProvider } from "../../context/NoteProvider";

const NoteList = () => {
  const { task: notes } = useNoteProvider();
  const { deleteNote } = useNoteProvider();

  if (notes.length === 0) {
    return <p className={styles.textMuted}>No Notes Yet.</p>;
  }
  return (
    <div className={styles.noteContainer}>
      {notes.map((note) => (
        <div
          key={note.id}
          className={styles.noteCard}
          style={{
            borderLeftColor:
              note.priority === "High"
                ? "red"
                : note.priority === "Medium"
                ? "orange"
                : "green",
          }}
        >
          <h3 className={styles.noteTitle}>{note.title}</h3>
          <p className={styles.noteDetail}>
            <strong>Category:</strong> {}
          </p>
          <p className={styles.noteDetail}>
            <strong>Priority:</strong> {}
          </p>
          <p className={styles.noteDescription}>{note.description}</p>

          <button
            onClick={() => deleteNote(note.id)}
            className={styles.deleteButton}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default NoteList;
