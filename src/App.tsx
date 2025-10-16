import { useState } from 'react'
import './App.css'
import Board from './Board'
import Round from './Round'

function App() {
  const [round, setRound] = useState<"O"|"X">("O");

  return (
    <>
      <Round round={round}/>
      <Board round={round} setRound={setRound}/>
    </>
  )
}

export default App
