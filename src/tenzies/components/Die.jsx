export default function Die(props) {
  return (
    <button onClick={() => props.toggle(props.id)} 
      className={`dice-button ${props.die.isFilled?"held":""}`}
    >
      {props.die.value}
    </button>
  )
}
