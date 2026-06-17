import React from "react"

export default function Status(props) {

  if(props.word.split("").every(letter => props.guessedLetters.includes(letter))){
    return (
      <div className="status" style={{backgroundColor:"#10A95B"}}>
        <h1>You Win!</h1>
      </div>
    )
  }
  else if(8 <= props.guessedLetters.filter(letter => !props.word.split("").includes(letter)).length){
    return (
      <div className="status" style={{backgroundColor:"#BA2A2A"}}>
        <h1>You Lose!</h1>
      </div>
    )
  } else {
    return (
      <div className="status">
        <h1/>
      </div>
    )
  }
}
