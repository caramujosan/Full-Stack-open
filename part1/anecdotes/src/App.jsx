import { useState } from 'react'


const Button = (props) => {
  return (
    <>
      <button onClick={props.onClick}>
        {props.text}
      </button>
    </>
  )
}

const Anecdote = (props) => {
  return (
    <>
      <h1>Anecdote of the day</h1>
      {props.anecdotes[props.selected]}
    </>
  )
}

const Votes = (props) => {
  return (
    <>
     has {props.voted[props.selected]} votes
    </>
  )
}


const MostVoted = (props) => {
  const voted = props.voted

  let maxy = 0
  let aneNum = 0

  for (let [anecdote, vote] of Object.entries(voted)) {
    if (maxy < vote) {
      maxy = vote
      aneNum = Number(anecdote)
    }
  }
  
  
  return (
    <>
      <h1>Anecdote with most votes</h1>
      {props.anecdotes[aneNum]}

      <p>has {maxy} votes</p>
    </>
  )
}


const App = () => {
  const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project makes it later!',
    'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    'Premature optimization is the root of all evil.',
    'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
    'The only way to go fast, is to go well.'
  ]


  const min = 0
  const max = anecdotes.length - 1

  const randomInt = (min,  max) => {
    return Math.floor(Math.random() * (max - min + 1) ) + min;
  }
  
  const [selected, setSelected] = useState(0)


  const [voted, setVoted] = useState(() => {
      const obj = {}
      for (let i = 0; i < anecdotes.length; i++) {
        obj[i]=0
      }
      return obj
  })


  const copyVoted = () => { 
    const copy = {...voted}
    copy[selected] += 1
    setVoted(copy)
  }



  return (
    <>
      <div>
        <Anecdote selected={selected} anecdotes={anecdotes} />
      </div>
      <div>
        <Votes voted={voted} selected={selected} />
      </div>
    
      <Button onClick={copyVoted} text="vote" /> 
      <Button onClick={() => setSelected(randomInt(min, max))} text="next anecdote"/>

      <div>
        <MostVoted anecdotes={anecdotes} voted={voted} />
      </div>

  </>
  )
}

export default App
