import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";

type Note = {
    id: number;
    title: string;
    description: string;
    tags: string[];
    isPinned: boolean;
    isArchived: boolean;
    isTrashed: boolean;
    createdAt: string;
};

type NotesContextType = {
    notes: Note[];
    addNote: (title: string, description: string, tags: string[]) => void;
    editNote: (id: number, title: string, description: string, tags: string[]) => void;
    trashNote: (id: number) => void;
    restoreNote: (id: number) => void;
    deletePermanently: (id: number) => void;
    togglePin: (id: number) => void;
    toggleArchive: (id: number) => void
};

const NotesContext = createContext<NotesContextType | undefined>(undefined);

export function useNotes() {
    const context = useContext(NotesContext);

    if (!context) {
        throw new Error("useNotes must be used inside NotesProvider");
    }

    return context;
}


type NotesProviderProps = {
    children: ReactNode;
};


function NotesProvider({ children }: NotesProviderProps) {
    const [notes, setNotes] = useState<Note[]>(() => {
        const saved = localStorage.getItem("notes");
        return saved ? JSON.parse(saved) : [];
    });
    useEffect(() => {
        localStorage.setItem("notes", JSON.stringify(notes));
    }, [notes]);

    function addNote(
        title: string,
        description: string,
        tags: string[]
    ) {
        const newNote: Note = {
            id: Date.now(),
            title,
            description,
            tags: tags || [],
            isPinned: false,
            isArchived: false,
            isTrashed: false,
            createdAt: new Date().toLocaleString(),
        };

        setNotes([newNote, ...notes]);
    }

    function trashNote(id: number) {
        setNotes(
            notes.map((note) => {
                if (note.id === id) {
                    return {
                        ...note,
                        isTrashed: true,
                        isPinned: false,
                        isArchived: false
                    }
                }
                else {
                    return note
                }
            }
            )
        )
    }

    function restoreNote(id: number) {
        setNotes(
            notes.map((note) => {
                if (note.id === id) {
                    return {
                        ...note,
                        isTrashed: false,
                    }
                }
                else {
                    return note
                }
            }
            )
        )
    }

    function deletePermanently(id: number) {
        setNotes(
            notes.filter((note) =>
                note.id !== id
            )
        )
    }

    function togglePin(id: number) {
        setNotes(
            notes.map((note) => {
                if (note.id === id) {
                    return {
                        ...note,
                        isPinned: !note.isPinned,
                    }
                }
                else {
                    return note
                }
            }
            )
        )
    }

    function toggleArchive(id: number) {
        setNotes(
            notes.map((note) => {
                if (note.id === id) {
                    return {
                        ...note,
                        isArchived: !note.isArchived,
                        isPinned: false,
                    }
                }
                else {
                    return note
                }
            }
            )
        )
    }

    function editNote(
        id: number,
        newTitle: string,
        newDEscription: string,
        newTags: string[]
    ){
        const updatedNotes = notes.map(function(note){
            if(note.id === id){
                return{
                    ...note,
                    title: newTitle,
                    description: newDEscription,
                    tags: newTags
                }
            }else{
                return note;
            }
        })
        setNotes(updatedNotes)
    }
    return (
        <NotesContext.Provider value={{ notes, addNote,editNote, trashNote, restoreNote, deletePermanently, togglePin, toggleArchive }}>
            {children}
        </NotesContext.Provider>
    );
}

export default NotesProvider;