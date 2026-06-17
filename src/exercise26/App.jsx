import React from "react"
import pads from "./pads"
import Pad from "./components/Pad.jsx"

export default function App(props) {
    const [statePads, setStatePads] = React.useState(pads)

    function toggleOn(id) {
        setStatePads(prevStatePads => 
          prevStatePads.map(pad => { 
            return pad.id === id ? {...pad, on: !pad.on} : pad
          })
        )
    }

    const padsElem = statePads.map(pad => <Pad key={pad.id} id={pad.id} color={pad.color} isOn={pad.on} handleClick={toggleOn}/>)

    return (
        <main>
            <div className="pad-container">
              <>{padsElem}</>
            </div>
        </main>
    )
}
