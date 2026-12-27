import { useState, useEffect } from 'react'
import Filter from './components/Filter'
import PersonForm from './components/PersonForm'
import Persons from './components/Persons'
import axios from 'axios'

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [newFilter, setNewFilter] = useState('')


  
  useEffect(() => {
    axios.get('http://localhost:3001/persons')
        .then(response => {
          setPersons(response.data)
        })
  }, [])
  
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