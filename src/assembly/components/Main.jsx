import React from "react"
import Hangman from "./Hangman"
import Keyboard from "./Keyboard"
import Languages from "./Languages"
import Status from "./Status"

export default function Main() {

  const [word, setWord] = React.useState("MOUSE")

  const [guessedLetters, setGuessedLetters] = React.useState(["O","E","H"])

  function letterPress(key) {
    if(!guessedLetters.includes(key)){
      setGuessedLetters(prevGuessedLetters => [...prevGuessedLetters, key])
    }
  }

  const numWrongGuesses = guessedLetters.filter(letter => !word.split("").includes(letter)).length

  return (
    <main>
      <>
        <Status word={word} guessedLetters={guessedLetters}/>
        <Languages wrongGuesses={numWrongGuesses}/>
        <Hangman word={word} guessedLetters={guessedLetters}/>
        <Keyboard word={word} guessedLetters={guessedLetters} letterPress={letterPress}/>
      </>
    </main>
  )
}
