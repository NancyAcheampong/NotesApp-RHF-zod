import { createContext, useContext, useReducer, type ReactNode } from "react";
import type { Note } from "../components/noteForm/NoteForm";

// import { useNavigate } from "react-router-dom";
interface NoteProviderProps {
  children?: ReactNode;
}

export type NoteContextType = {
  credentials?: null;
  profileImageUrl?: string;
  task: Note[];
  dispatch: React.Dispatch<AppAction>;
  addNote: (newNote: Note) => void;
  deleteNote: (id: number) => void;
};

const NoteContext = createContext<NoteContextType | null>(null);

// eslint-disable-next-line react-refresh/only-export-components
export const useNoteProvider = () => {
  const context = useContext(NoteContext);
  if (!context) {
    throw new Error("useNote must be used within an NoteProvider");
  }
  return context;
};

export type AppAction =
  | { type: "ADD_NOTE"; payload: Note }
  | { type: "DELETE_NOTE"; payload: number };

const NOTE_STORAGE_KEY = "notesReducer";

const saveNotesToLocalStorage = (notes: Note[]): void => {
  try {
    localStorage.setItem(NOTE_STORAGE_KEY, JSON.stringify(notes));
  } catch (error) {
    console.error("Error saving notes to localStorage:", error);
  }
};

const loadNotesFromLocalStorage = (): Note[] => {
  try {
    const storedNotes = localStorage.getItem(NOTE_STORAGE_KEY);
    return storedNotes ? JSON.parse(storedNotes) : [];
  } catch (error) {
    console.error("Error loading notes from localStorage:", error);
    return [];
  }
};

function notesReducer(state: Note[], action: AppAction): Note[] {
  switch (action.type) {
    case "ADD_NOTE":
      saveNotesToLocalStorage([...state, action.payload]);
      return [...state, action.payload];
    case "DELETE_NOTE":
      saveNotesToLocalStorage(
        state.filter((note) => note.id !== action.payload)
      );
      return state.filter((note) => note.id !== action.payload);
    default:
      return state;
  }
}

const NoteProvider = ({ children }: NoteProviderProps) => {
  const [task, dispatch] = useReducer(
    notesReducer,
    loadNotesFromLocalStorage()
  );

  const addNote = (newNote: Note) => {
    // saveNotesToLocalStorage([ ...notes, newNote]);
    dispatch({ type: "ADD_NOTE", payload: newNote });
  };

  const deleteNote = (id: number) => {
    dispatch({ type: "DELETE_NOTE", payload: id });
  };

  return (
    <>
      <NoteContext.Provider value={{ task, dispatch, addNote, deleteNote }}>
        {children}
      </NoteContext.Provider>
    </>
  );
};

export default NoteProvider;
