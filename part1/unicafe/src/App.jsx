import { useState } from 'react'

const Button = (props) => (
    <button onClick={props.onClick}>
      {props.text}
    </button>
)

const SectionTitle = (props) => <h1>{props.text}</h1>


const Statistics = (props) => {
  if (isNaN(props.average)) {
    return <p>No feddback given</p>
  }
  return (
    <>
      <table>
        <tbody>
          <StatisticLine text="good" value={props.good} />
          <StatisticLine text="neutral" value={props.neutral} />
          <StatisticLine text="bad" value={props.bad} />
          <StatisticLine text="all" value={props.total} />
          <StatisticLine text="average" value={props.average} />
          <StatisticLine text="positive" value={props.positive} />
        </tbody>
      </table>
    </>
  )
}

const StatisticLine = (props) => {
  return (
    <>
      <tr>
        <td>{props.text}</td> 
        <td>{props.value}</td>
      </tr>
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