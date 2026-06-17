import {useState} from "react"

export default function Joke(props) {

    const [isShown, setIsShown] = useState(false)

    function toggleShown() {
        setIsShown(prevIsShown => !prevIsShown)
    }

    console.log(isShown)
    return (
        <article>
            <h3>{props.setup}</h3>
            {isShown && <p>{props.punchline}</p>}
            <button onClick={toggleShown}>Show Punchline</button>
            <hr />
        </article>
    )
}
