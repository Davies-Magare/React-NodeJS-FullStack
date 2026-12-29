import { useState } from 'react'
const Header = ({ text }) => {
  return (
    <h1>{ text }</h1>
  )
}
const Button = ({onClick, text}) => {
  return (
    <button onClick={onClick}>{text}</button>
  )
}
const Display = ({item}) => {
  return (
    <div>{item}</div>
  )
}
const Statistics = ({data}) => {
  const {good, bad, neutral} = data;

  let all = good + bad + neutral;
  let average = (good - bad) / all || 0;
  let positive = (good / all) * 100 || 0;

  if (!all) return <p>No feedback given</p>
  return (
    <table>
      <StatisticLine feedback="good" count={good} />
      <StatisticLine feedback="neutral" count={neutral} />
      <StatisticLine feedback="bad" count={bad} />
      <StatisticLine feedback="all" count={all} />
      <StatisticLine feedback="average" count={average} />
      <StatisticLine feedback="positive" count={positive + "%"} />
    </table>

  )
}

const StatisticLine = ({feedback, count}) => {
  return (
    <tr>
      <td>{feedback}</td>
      <td>{count}</td>
    </tr>
  )
}


const App = () => {
  
  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);
  

  const handleGood = () => {
    setGood(good + 1); 
  }
  const handleBad = () => {
    setBad(bad + 1);
  }
  const handleNeutral = () => {
    setNeutral(neutral + 1);
  }

  return (
    <div>
      <Header text="give feedback"/>
      <Button onClick={handleGood} text="good"/>
      <Button onClick={handleNeutral} text="neutral"/>
      <Button onClick={handleBad} text="bad"/>
      <Header text="statistics" />
      <Statistics data= {{
        good: good,
        neutral: neutral,
        bad: bad,
      }}/>

    </div>
  )
}

export default App