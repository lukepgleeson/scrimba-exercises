export default function Joke(props) {
    return (
        <article>
            <h3>{props.setup}</h3>
            <p>{props.punchline}</p>
        </article>
    )
}
