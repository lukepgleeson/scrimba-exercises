import React from "react"

export default function Hangman(props) {

  const boxes = props.word.split("").map((letter, index) => {
    return(
      <div key={index} className="box">
        {props.guessedLetters.includes(letter) ? letter : " "}
      </div>
    )
  })

  return (
    <div className="hangman">
      <>
        {boxes}
      </>
    </div>
  )
}
