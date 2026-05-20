import { useState, useEffect } from "react";
import { useNotes } from "../context/NotesContext";

// Type for a note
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

// Props for the modal
type NoteModalProps = {
  note: Note;
  mode: "view" | "edit";
  onClose: () => void;
};

const NoteModal = ({ note, mode, onClose }: NoteModalProps) => {
  const { editNote } = useNotes();

  // Local state for the edit form fields
  const [title, setTitle] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [tagInput, setTagInput] = useState<string>("");

  // When the modal opens (note changes), fill the form fields
  useEffect(() => {
    setTitle(note.title);
    setDescription(note.description);
    setTagInput(note.tags.join(", "));
  }, [note]);

  // Save handler for edit mode
  const handleSave = () => {
    if (title.trim() === "" || description.trim() === "") {
      alert("Title and description cannot be empty!");
      return;
    }

    // Convert the comma-separated string back into an array
    const tagsArray = tagInput
      .split(",")
      .map((tag) => tag.trim())
      .filter((tag) => tag !== "");

    editNote(note.id, title, description, tagsArray);
    onClose();
  };

  return (
    // Background overlay - clicking it closes the modal
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      {/* Modal box - stopPropagation prevents close when clicking inside */}
      <div
        className="bg-white rounded-lg shadow-xl max-w-lg w-full p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl font-bold mb-4 text-gray-800">
          {mode === "edit" ? "✏️ Edit Note" : "📄 Note Details"}
        </h2>

        {mode === "edit" ? (
          // ----- EDIT MODE: Show input fields -----
          <>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Title"
              className="w-full px-3 py-2 mb-3 border border-gray-300 rounded-md"
            />

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Description"
              rows={5}
              className="w-full px-3 py-2 mb-3 border border-gray-300 rounded-md"
            />

            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              placeholder="Tags (comma separated)"
              className="w-full px-3 py-2 mb-4 border border-gray-300 rounded-md"
            />

            <div className="flex justify-end gap-2">
              <button
                onClick={onClose}
                className="bg-gray-300 hover:bg-gray-400 px-4 py-2 rounded-md"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold px-4 py-2 rounded-md"
              >
                Save
              </button>
            </div>
          </>
        ) : (
          // ----- VIEW MODE: Show note details (read-only) -----
          <>
            <h3 className="text-lg font-bold mb-2">{note.title}</h3>

            <p className="text-gray-700 whitespace-pre-wrap mb-3">
              {note.description}
            </p>

            {note.tags.length > 0 && (
              <div className="flex flex-wrap gap-1 mb-3">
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

            <p className="text-xs text-gray-400 mb-4">
              Created: {note.createdAt}
            </p>

            <div className="flex justify-end">
              <button
                onClick={onClose}
                className="bg-gray-300 hover:bg-gray-400 px-4 py-2 rounded-md"
              >
                Close
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default NoteModal;