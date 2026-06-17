import Joke from "./Joke"
import jokesData from "./jokesData"

export default function App() {

    const jokes = jokesData.map(joke => <Joke setup={joke.setup} punchline={joke.punchline} />)

    return (
        <>
            {jokes}
        </>
    )
}
