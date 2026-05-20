import { useState } from "react";
import { useNotes } from "../context/NotesContext";

function NotesForam() {
    const { addNote } = useNotes()

    const [title, setTitle] = useState<string>("")
    const [description, setDescription] = useState<string>("")
    const [tagInput, setTagInput] = useState<string>("")

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        if (title.trim() === "" || description.trim() === "") {
            alert("Please enter both title and description!")
            return;
        }

        const tagArray = tagInput.split(",")
            .map((tag) => tag.trim())
            .filter((tag) => tag !== "")

        addNote(title, description, tagArray)

        setTitle("")
        setDescription("")
        setTagInput("")

    }

    return (
        <form
            onSubmit={handleSubmit}
            className="bg-white p-5 rounded-lg shadow-md mb-6"
        >
            <h2 className="text-lg font-semibold mb-3 text-gray-800">
                ➕ Create a New Note
            </h2>

            <input
                type="text"
                placeholder="Note Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 mb-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />

            <input
                placeholder="Note Description..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3 py-2 mb-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />

            <input
                type="text"
                placeholder="Tags (comma separated, e.g. work, study, urgent)"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                className="w-full px-3 py-2 mb-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />

            <button
                type="submit"
                className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold px-4 py-2 rounded-md transition-colors"
            >
                Add Note
            </button>
        </form>
    );
};

export default NotesForam;