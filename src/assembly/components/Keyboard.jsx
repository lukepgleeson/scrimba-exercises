import React from "react"

export default function Keyboard(props) {

  const keys = [
    'A', 'B', 'C', 'D', 'E', 'F', 'G',
    'H', 'I', 'J', 'K', 'L', 'M', 'N',
    'O', 'P', 'Q', 'R', 'S', 'T', 'U',
    'V', 'W', 'X', 'Y', 'Z'
  ];

  const keyElems = keys.map(key => {
    let keyColor = "#FCBA29"
    if(props.guessedLetters.includes(key)) {
      keyColor = props.word.split("").includes(key) ? "#10A95B" : "#EB5D49"
    }
    return (
      <button key={key} className="key" style={{backgroundColor:keyColor}} onClick={() => props.letterPress(key)}>
        {key}
      </button>
    )
  })

  return (
    <div className="keyboard">
      <>
        {keyElems}
      </>
    </div>
  )
}
