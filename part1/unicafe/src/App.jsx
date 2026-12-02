import { useState } from 'react'

const Button = (props) => (
    <button onClick={props.onClick}>
      {props.text}
    </button>
)

const SectionTitle = (props) => <h1>{props.text}</h1>


const Statistics = (props) => {
  return (
    <>
      <p>good {props.good} </p>
      <p>neutral {props.neutral} </p>
      <p>bad {props.bad} </p>
      <p>all {props.total} </p>
      <p>average {props.average} </p>
      <p>positive {props.positive} %</p>
    </>
  )
}

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  const total = good + neutral + bad
  const average = (good - bad) / total
  const positive = good / total * 100


  return (
    <div>
      <SectionTitle text="give feedback" />

      <div>
        <Button onClick={() => setGood(good + 1)} text="good" />
        <Button onClick={() => setNeutral(neutral + 1)} text="neutral"/>
        <Button onClick={() => setBad(bad + 1)} text="bad" />
      </div>

      <SectionTitle text="statistics" />

      <div>
        <Statistics 
          good={good}
          neutral={neutral}
          bad={bad}
          total={total} 
          average={average}
          positive={positive}
        />
      </div>
    </div>
  )
}

export default App