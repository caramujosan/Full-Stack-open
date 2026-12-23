import { useState } from 'react'

const App = () => {
  const [persons, setPersons] = useState([
    { id: '1', name: 'Arto Hellas', number: '32-21-2332431' }
  ])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')


  const addEntry = (event) => {
    event.preventDefault()
    const leanedName = newName.trim()                
    const alreadyAdded = persons.some(person => {
      return person.name.toLowerCase() === leanedName.toLowerCase()
    })
    if (alreadyAdded) {
      alert(`${leanedName} is already added to the phonebook`)
      return
    }
    const nameObject = {
      id: String(persons.length + 1),
      name: leanedName,
      number: String(newNumber)
    }
    setPersons(persons.concat(nameObject))
    setNewName('')
    setNewNumber('')
  }
  
  const handleNameChange = (event) => {
    setNewName(event.target.value)
  }

  const handleNumberChange = (event) => {
    setNewNumber(event.target.value)
  }


  return (
    <div>
      <h2>Phonebook</h2>
      <form onSubmit={addEntry}>
        <div>name: <input value={newName} onChange={handleNameChange} /></div>
        <div>number: <input value={newNumber} onChange={handleNumberChange} /></div>
        <div><button type="submit">add</button></div>
      </form>
      <h2>Numbers</h2>
        {persons.map(person => (
          <p key={person.id}>{person.name} {person.number}</p>
        ))}
    </div>
  )
}

export default App