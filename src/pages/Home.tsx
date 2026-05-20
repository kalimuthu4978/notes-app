import { useState } from "react";
import { useNotes } from "../context/NotesContext";
import NotesForm from "../components/NotesForm";
import NoteCard from "../components/NoteCard";
import SearchFilter from "../components/SearchFilter";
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

function Home() {
  const { notes } = useNotes();

  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedTag, setSelectedTag] = useState<string>("");

  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [modalMode, setModalMode] = useState<"view" | "edit">("view");

  function handleView(note: Note) {
    setSelectedNote(note);
    setModalMode("view");
  }

  function handleEdit(note: Note) {
    setSelectedNote(note);
    setModalMode("edit");
  }

  function handleClose() {
    setSelectedNote(null);
  }

  const activeNotes = notes.filter(function (note) {
    return !note.isArchived && !note.isTrashed;
  });

  const allTags: string[] = [];

  activeNotes.forEach(function (note) {
    note.tags.forEach(function (tag) {
      if (!allTags.includes(tag)) {
        allTags.push(tag);
      }
    });
  });

  const filteredNotes = activeNotes.filter(function (note) {
    const titleMatch = note.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const descMatch = note.description
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    let matchesTag = true;

    if (selectedTag !== "") {
      matchesTag = note.tags.includes(selectedTag);
    }

    return (titleMatch || descMatch) && matchesTag;
  });

  const pinnedNotes = filteredNotes.filter(function (note) {
    return note.isPinned;
  });

  const otherNotes = filteredNotes.filter(function (note) {
    return !note.isPinned;
  });

  let pinnedSection = null;

  if (pinnedNotes.length > 0) {
    pinnedSection = (
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-3">
          📌 Pinned Notes
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {pinnedNotes.map(function (note) {
            return (
              <NoteCard
                key={note.id}
                note={note}
                onView={handleView}
                onEdit={handleEdit}
              />
            );
          })}
        </div>
      </div>
    );
  }

  let notesSections = null;

  if (otherNotes.length === 0 && pinnedNotes.length === 0) {
    notesSections = (
      <p className="text-gray-500 text-center py-8">
        No notes found.
      </p>
    );
  } else {
    notesSections = (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {otherNotes.map(function (note) {
          return (
            <NoteCard
              key={note.id}
              note={note}
              onView={handleView}
              onEdit={handleEdit}
            />
          );
        })}
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <NotesForm />

      <SearchFilter
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedTag={selectedTag}
        setSelectedTag={setSelectedTag}
        allTags={allTags}
      />

      {pinnedSection}

      <div>
        <h2 className="text-lg font-semibold text-gray-700 mb-3">
          🗒️ All Notes
        </h2>

        {notesSections}
      </div>

      {selectedNote && (
        <NoteModal
          note={selectedNote}
          mode={modalMode}
          onClose={handleClose}
        />
      )}
    </div>
  );
}

export default Home;