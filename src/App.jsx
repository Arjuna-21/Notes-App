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
  }, [notes])
  const [editNote, setEditNote] = useState(null)
  const [search, setSearch] = useState("")
  useEffect(() => {
    localStorage.setItem(
      "notes",
      JSON.stringify(notes)
    )
  }, [notes])

  const [category, setCategory] = useState("study")
  useEffect(() => {
    localStorage.setItem(
      "notes",
      JSON.stringify(notes)
    )
  }, [notes])

  const [filterCategory, setFilterCategory] = useState("All")
  

  function addNote() {
    if (editNote !== null) {
      const updateNotes = notes.map((item) => item.id === editNote
        ? {
          ...item,
          text: note,
          color: color,
          category: category
        } : item
      )
      setNotes(updateNotes)
      setEditNote(null)
    }
    else {
      const newNote = {
        id: Date.now(),
        text: note,
        color: color,
        category: category
      }
      setNotes([...notes, newNote])
    }
    setNote("")
    setColor("lightyellow")
    setCategory("study")
  }
  function deleteNote(id) {
    const updateNotes = notes.filter((note) =>
      note.id !== id
    )
    setNotes(updateNotes)
  }
  function editID(singleNote) {
    setNote(singleNote.text)
    setCategory(singleNote.category)
    setColor(singleNote.color)
    setEditNote(singleNote.id)
  }
  const filteredNotes = notes.filter((item) =>{
    const matchesCategory = filterCategory === "All" 
    || 
    item.category === filterCategory
    const matchesSearch = item.text.toLowerCase().includes(search.toLowerCase())
    return (
      matchesCategory && matchesSearch
    )
  })
  //   (item.text || "")
  //     .toLowerCase()
  //     .includes(search.toLowerCase()) ||

  //   (item.category || "")
  //     .toLowerCase()
  //     .includes(search.toLowerCase())
  // );
  return (
    <div className='main'>
      <div className="container">
        <h1>Notes App</h1>

        <input type="text" placeholder='Search Notes' value={search} onChange={(e) => setSearch(e.target.value)} className='input-box' />
        <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)} className='category-select'>
          <option value="All">All</option>
          <option value="study">Study</option>
          <option value="work">Work</option>
          <option value="personal">Personal</option>
        </select>
        <div className="input-section">
          <input type="text" placeholder='Enter note' value={note} onChange={(e) => setNote(e.target.value)} className='input-box' />
          <select value={color} onChange={(e) => setColor(e.target.value)} className='color-select'>
            <option value="lightyellow">Yellow</option>
            <option value="lightblue">Blue</option>
            <option value="lightgreen">Green</option>
            <option value="pink">Pink</option>
          </select>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className='category-select'>
            <option value="study">Study</option>
            <option value="work">Work</option>
            <option value="personal">Personal</option>
          </select>
          <button onClick={addNote} className='add-btn' >
            {
              editNote !== null ?
                "save" : "Add"
            }
          </button>


        </div>
        <div className="notes-grid">
          {
            filteredNotes.map((item) => (
              <div key={item.id} className='id' style={{ backgroundColor: item.color }}>
                <li><p className='text'>{item.text}</p></li>
                <h3 className='category-text'>{item.category}</h3>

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