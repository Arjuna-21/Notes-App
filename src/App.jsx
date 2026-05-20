import React, { useEffect, useState } from 'react'
import "./App.css"

function App() {
  const [note, setNote] = useState("")
  
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem("notes");
    return savedNotes ? JSON.parse(savedNotes) : [];
  });
  const [color, setColor] = useState("lightyellow")
  useEffect(() => {
    localStorage.setItem(
      "notes",
      JSON.stringify(notes)
    )
  } ,[notes])
  const [editNote, setEditNote] = useState(null)
  const [search, setSearch] = useState("")
  useEffect(() => {
    localStorage.setItem(
      "notes", 
      JSON.stringify(notes)
    )
  }, [notes])

  function addNote() {
    if (editNote !== null) {
      const updateNotes = notes.map((item) => item.id === editNote
        ? {
          ...item,
          text: note,
          color : color
        } : item
      )
      setNotes(updateNotes)
      setEditNote(null)
    }
    else {
      const newNote = {
        id: Date.now(),
        text: note,
        color : color
      }
      setNotes([...notes, newNote])
    }
    setNote("")
    setColor("lightyellow")
  }
  function deleteNote(id) {
    const updateNotes = notes.filter((note) =>
      note.id !== id
    )
    setNotes(updateNotes)
  }
  function editID(singleNote) {
    setNote(singleNote.text)
    setColor(singleNote.color)
    setEditNote(singleNote.id)
  }
  const filteredNotes =
    notes.filter((item) => 
      item.text.toLowerCase().includes(search.toLowerCase())
    )
  return (
    <div className='main'>
      <div className="container">
        <h1>Notes App</h1>
        <input type="text" placeholder='Search Notes' value={search} onChange={(e) => setSearch(e.target.value)} className='input-box' />
        <div className="input-section">
          <input type="text" placeholder='Enter note' value={note} onChange={(e) => setNote(e.target.value)} className='input-box' />
          <select value={color} onChange={(e) => setColor(e.target.value)} className='color-select'>
            <option value="lightyellow">Yellow</option>
            <option value="lightblue">Blue</option>
            <option value="lightgreen">Green</option>
            <option value="pink">Pink</option>
          </select>
          <button onClick={addNote} className='add-btn' >
            {
              editID !== null ?
              "save" : "Add"
            }
          </button>
          

        </div>
        <div className="notes-grid">
          {
            filteredNotes.map((item) => (
              <div key={item.id} className='id'style={{backgroundColor:item.color}}>
                <li><p className='text'>{item.text}</p></li>
                <div className="btn-section">
                  <button onClick={() => editID(item)}
                    className='edit-btn'>Edit</button>
                  <button onClick={() => deleteNote(item.id)} className='delete-btn'>Delete</button>
                </div>
              </div>
            ))
          }
        </div>
      </div>
    </div>
  )
}

export default App