import { useState } from 'react'
import './App.css'

function App() {
  const [search, setSearch] = useState('')

  const notes = [
    'FSD-Node.pdf',
    'React-Notes.pdf',
    'JavaScript-Notes.pdf'
  ]

  const filteredNotes = notes.filter((note) =>
    note.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="app">
      <header>
        <h1>FSD Notes Portal</h1>
        <p>Your one-stop destination for Full Stack Development Notes</p>
      </header>

      <main>
        <h2>Available Notes</h2>

        <input
          type="text"
          placeholder="Search notes by filename..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="notes-container">
          {filteredNotes.length > 0 ? (
            filteredNotes.map((note, index) => (
              <div className="note-card" key={index}>
                <h3>{note}</h3>

                <a
                  href={`http://localhost:5000/files/${note}`}
                  download
                >
                  Download Notes
                </a>
              </div>
            ))
          ) : (
            <p>No notes found!</p>
          )}
        </div>
      </main>

      <footer>
        <p>© 2026 FSD Notes Portal | Created for FSD Assignment</p>
      </footer>
    </div>
  )
}

export default App