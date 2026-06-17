import React from "react"
import Die from "./components/Die.jsx"
import { useWindowSize } from 'react-use'
import Confetti from 'react-confetti'

export default function App() {

  function genRandomDie(die) {
    return die == null || !die.isFilled ?
      {value: Math.ceil(Math.random()*6), isFilled: false} :
      die
  }

  const [dice, setDice] = React.useState( () =>
    Array.from(
      { length: 10 }, () => (genRandomDie(null))
    )
  )

  const buttonRef = React.useRef(null)

  const [rollCount, setRollCount] = React.useState(0)

  const [endGameText, setEndGameText] = React.useState()

  const [gameOver, setGameOver] = React.useState(false)

  function toggleDie(id) {
    if(gameOver) {
      return 0
    }
    setDice(prevDice => prevDice.map((die, index) => {
      return index === id ? {...die, isFilled: !die.isFilled} : die
    })) 
  }

  React.useEffect(() => {
    const winningValue = dice[0].value
    if(endGameText == null){
      if(rollCount >= 11) {
        setEndGameText(<h2 className="end-game-text">You Lose!</h2>)
        setGameOver(true)
      }
      else if(dice.filter(die => die.isFilled && die.value === winningValue).length === dice.length) {
        setEndGameText(<h2 className="end-game-text">You Win!</h2>)
        setGameOver(true)
      }
    }
    buttonRef.current.focus()
  }, [dice, rollCount])

  function restart() {
    setDice(
      Array.from(
        { length: 10 }, () => (genRandomDie(null))
      )
    )
    setRollCount(0)
    setEndGameText(null)
    setGameOver(false)
  }

  const diceButtons = dice.map((die, index) => <Die key={index} id={index} die={die} toggle={toggleDie}/>)

  function reroll() {
    if(gameOver) {
      return 0
    }
    setDice(prevDice => prevDice.map(prevDie => genRandomDie(prevDie)))
    setRollCount(prevRollCount => prevRollCount+1)
  }

  return(
    <main>
      {gameOver?<Confetti/>:null}
      <h1 className="title">Tenzies</h1>
      <p className="instructions">Roll until all dice are the same. Click each die to freeze it at its current value between rolls.</p>
      <div className="diceButtons">
        {diceButtons}
      </div>
      <div className="rollButton">
        {gameOver?
          <button onClick={restart} ref={buttonRef}>Restart?</button>:
          <button onClick={reroll} ref={buttonRef}>Roll</button>
        }
        <h2>Roll {rollCount} of 10</h2>
      </div>
      <div className="end-game-div">
        {endGameText}
      </div>
    </main>
  )
}
