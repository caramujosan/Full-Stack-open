import { useState, useEffect } from 'react'
import Filter from './components/Filter'
import PersonForm from './components/PersonForm'
import Persons from './components/Persons'
import personService from './services/persons'

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [newFilter, setNewFilter] = useState('')


  useEffect(() => {
    personService
        .getAll()
        .then(initialPersons => setPersons(initialPersons))
  }, [])
  

  const addEntry = (event) => {
    event.preventDefault()
    
    const trimmedName = newName.trim()
    const alreadyAddedName = persons.some(person => {
      return person.name.toLowerCase() === trimmedName.toLowerCase()
    })
  
    if (alreadyAddedName) {
      alert(`${trimmedName} is already added to the phonebook`)
      return
    }
    console.log(event.target.value)

    const nameObject = {
      id: String(persons.length + 1),
      name: trimmedName,
      number: String(newNumber)
    }

    personService
      .addPersonToServer(nameObject)
      .then(newPerson => {
        setPersons(persons.concat(newPerson))
      })
      .catch(error => alert(error))
    setNewName('')
    setNewNumber('')
  }
  

  const handleNameChange = (event) => {
    setNewName(event.target.value)
  }

  const handleNumberChange = (event) => {
    setNewNumber(event.target.value)
  }

  // Filter feature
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
    <>
      <h2>Phonebook</h2>
      
      <Filter newFilter={newFilter} handleFilterName={handleFilterName} />

      <h3>add a new</h3>

      <PersonForm
          addEntry={addEntry}
          newName={newName} handleNameChange={handleNameChange}
          newNumber={newNumber} handleNumberChange={handleNumberChange}
      />

      <h3>Numbers</h3>
      
      <Persons
        personsToShow={personsToShow}
      />
    </>
  )
}

export default App