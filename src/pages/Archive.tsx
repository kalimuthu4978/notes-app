import { useState } from "react";
import { useNotes } from "../context/NotesContext";
import NoteCard from "../components/NoteCard";
import NoteModal from "../components/NoteModal";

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

const Archive = () => {
  const { notes } = useNotes();

  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [modalMode, setModalMode] = useState<"view" | "edit">("view");

  const archivedNotes = notes.filter(
    (note) => note.isArchived && !note.isTrashed
  );

  const handleView = (note: Note) => {
    setSelectedNote(note);
    setModalMode("view");
  };

  const handleEdit = (note: Note) => {
    setSelectedNote(note);
    setModalMode("edit");
  };

  const handleClose = () => {
    setSelectedNote(null);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        📦 Archived Notes
      </h2>

      {archivedNotes.length === 0 ? (
        <p className="text-gray-500 text-center py-8">
          No archived notes yet.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {archivedNotes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onView={handleView}
              onEdit={handleEdit}
            />
          ))}
        </div>
      )}

      {selectedNote && (
        <NoteModal
          note={selectedNote}
          mode={modalMode}
          onClose={handleClose}
        />
      )}
    </div>
  );
};

export default Archive;