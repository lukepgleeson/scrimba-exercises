export default function Pad(props) {

  return(
    <button 
      id={props.id} 
      style={{backgroundColor:props.color}} 
      className={props.isOn?"on":null} 
      onClick={() => props.handleClick(props.id)}/>
  )
}
