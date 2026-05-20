import { useNotes } from "../context/NotesContext"
import NoteCard from "../components/NoteCard"

function Trash() {
    const { notes } = useNotes()

    const trashNotes = notes.filter(
        (note) => !note.isArchived && note.isTrashed
    )
    let trashSection = null
    if (trashNotes.length === 0) {
        <p className="text-gray-500 text-center py-8">
            No Trashed notes yet.
        </p>
    } else {
        trashSection = (
            <div>
                {trashNotes.map(function(note){
                    return(
                        <NoteCard 
                        key={note.id}
                        note={note}
                        />
                    )
                })}
            </div>
        )
    }
  return (

    <div className="max-w-6xl mx-auto px-4 py-6">

      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        📦 Trashed Notes
      </h2>

      {trashSection}

    </div>

  );
}


export default Trash