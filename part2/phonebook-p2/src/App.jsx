import { useState } from 'react'

const App = () => {
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas', id: '1' }
  ])
  const [newName, setNewName] = useState('')

  const addName = (event) => {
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
      name: leanedName,
      id: String(persons.length + 1)
    }

    setPersons(persons.concat(nameObject))
    setNewName('')
  }


  const handleNameChange = (event) => {
    setNewName(event.target.value)
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <form onSubmit={addName}>
        <div>
          name: <input value={newName} onChange={handleNameChange} />
        </div>
        <div>
          <button type="submit">add</button>
        </div>
      </form>
      <h2>Numbers</h2>
        {persons.map(person => (
          <p key={person.id}>{person.name}</p>
        ))}
    </div>
  )
}

export default App