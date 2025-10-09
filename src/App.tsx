import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Board from './Board'
import Round from './Round'

function App() {
  const [round, setRound] = useState<"O"|"X">("O");

  return (
    <>
      <Round round={round}/>
      <Board />
    </>
  )
}

export default App
