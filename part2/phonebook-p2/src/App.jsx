import { useState } from 'react'

const App = () => {
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas', number: '040-123456', id: 1 },
    { name: 'Ada Lovelace', number: '39-44-5323523', id: 2 },
    { name: 'Dan Abramov', number: '12-43-234345', id: 3 },
    { name: 'Mary Poppendieck', number: '39-23-6423122', id: 4 }
  ])

  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [newFilter, setNewFilter] = useState('')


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

  const leanedFilter = newFilter.trim().toLowerCase()
  const personsToShow = ""
  ? persons
  : persons.filter(person => person.name
    .toLowerCase()
    .includes(leanedFilter))

  const handleFilterName = (event) => {
    setNewFilter(event.target.value)
  }


  return (
    <div>
      <h2>Phonebook</h2>
      <div>
        filter shwon with <input onChange={handleFilterName} />
      </div>
      <form onSubmit={addEntry}>
        <h2>add a new</h2>
        <div>name: <input value={newName} onChange={handleNameChange} /></div>
        <div>number: <input value={newNumber} onChange={handleNumberChange} /></div>
        <div><button type="submit">add</button></div>
      </form>
      <h2>Numbers</h2>
        {personsToShow.map(person => (
            <p key={person.id}>{person.name} {person.number}</p>
        ))
        }
        
    </div>
  )
}

export default App