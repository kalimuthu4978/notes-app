import { useNotes } from "../context/NotesContext";

// Type for the note object that gets passed in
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

// Props that this component accepts
type NoteCardProps = {
  note: Note;
  onView?: (note: Note) => void
  onEdit?: (note: Note) => void
};

const NoteCard = ({ note, onView, onEdit }: NoteCardProps) => {
  const {
    trashNote,
    togglePin,
    toggleArchive,
    restoreNote,
    deletePermanently,
  } = useNotes();

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-4 flex flex-col justify-between">
      {/* ----- Top Section: Title, Description, Tags ----- */}
      <div>
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-lg text-gray-800 break-words">
            {note.title}
          </h3>
          {note.isPinned && <span title="Pinned">📌</span>}
        </div>

        {/* Show only first 100 characters as preview */}
        <p className="text-gray-600 text-sm mb-3 break-words">
          {note.description.length > 100
            ? note.description.substring(0, 100) + "..."
            : note.description}
        </p>

        {/* Tags */}
        {note.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-2">
            {note.tags.map((tag, index) => (
              <span
                key={index}
                className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        <p className="text-xs text-gray-400">Created: {note.createdAt}</p>
      </div>

      {/* ----- Bottom Section: Action Buttons ----- */}
      <div className="mt-3 flex flex-wrap gap-2">
        {note.isTrashed ? (
          // Trash mode: only Restore and Delete Forever
          <>
            <button
              onClick={() => restoreNote(note.id)}
              className="bg-green-500 hover:bg-green-600 text-white text-xs px-2 py-1 rounded"
            >
              Restore
            </button>
            <button
              onClick={() => {
                if (window.confirm("Delete this note permanently?")) {
                  deletePermanently(note.id);
                }
              }}
              className="bg-red-500 hover:bg-red-600 text-white text-xs px-2 py-1 rounded"
            >
              Delete Forever
            </button>
          </>
        ) : (
          // Normal mode: Pin, Archive, Trash
          // Normal mode: View, Edit, Pin, Archive, Trash
          <>
            {onView && (
              <button
                onClick={() => onView(note)}
                className="bg-blue-500 hover:bg-blue-600 text-white text-xs px-2 py-1 rounded"
              >
                View
              </button>
            )}
            {onEdit && (
              <button
                onClick={() => onEdit(note)}
                className="bg-gray-500 hover:bg-gray-600 text-white text-xs px-2 py-1 rounded"
              >
                Edit
              </button>
            )}
            <button
              onClick={() => togglePin(note.id)}
              className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 text-xs px-2 py-1 rounded"
            >
              {note.isPinned ? "Unpin" : "Pin"}
            </button>
            <button
              onClick={() => toggleArchive(note.id)}
              className="bg-purple-500 hover:bg-purple-600 text-white text-xs px-2 py-1 rounded"
            >
              {note.isArchived ? "Unarchive" : "Archive"}
            </button>
            <button
              onClick={() => trashNote(note.id)}
              className="bg-red-500 hover:bg-red-600 text-white text-xs px-2 py-1 rounded"
            >
              Trash
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default NoteCard;