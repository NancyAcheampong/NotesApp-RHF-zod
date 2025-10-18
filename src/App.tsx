// import { useReducer } from "react";
import NoteForm from "./components/noteForm/NoteForm";
import NoteList from "./components/noteList/NoteList";
import NoteProvider from "./context/NoteProvider";
// import type { Note } from "./components/noteForm/NoteForm";
// import styles from "./App.module.css";





function App() {

// const [notes, dispatch] = useReducer()




  // const [notes, setNotes] = useState<Note[]>([])

  // const deleteNote = (id: number) => {
  //   const updatedNotes = notes.filter((note) => note.id !== id);
  //   setNotes(updatedNotes)
  // }

  return (
    <div>
      <NoteProvider>
      <NoteForm />
      <NoteList />
      </NoteProvider>
    </div>
  );
}

export default App;