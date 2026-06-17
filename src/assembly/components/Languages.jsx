import React from "react"

export default function Languages(props) {
  
  const languages = [
      {name:"HTML", color:"#E2680F"},
      {name:"CSS", color:"#328AF1"},
      {name:"Javascript", color:"#F4EB13"},
      {name:"React", color:"#2ED3E9"},
      {name:"Typescript", color:"#298EC6"},
      {name:"Node.js", color:"#599137"},
      {name:"Python", color:"#FFD742"},
      {name:"Ruby", color:"#D02B2B"},
      {name:"Assembly", color:"#2D519F"}
    ]

  const languagesElems = languages.map((language, index) => {

    return (
      <div key={index} className="language"
        style={{
          backgroundColor:language.color,
          opacity:props.wrongGuesses>index?0.2:1
        }}>
        {language.name}
      </div>
    )
  })

  return (
    <div className="languages">
      <>
        {languagesElems}
      </>
    </div>
  )
}
