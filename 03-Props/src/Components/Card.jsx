 

const Card = (props) => {
  return (
    <div className="card">
        <h1>{props.user}</h1>
        <p>{props.info}</p>
        <button>{props.button}</button>
    </div>
  )
}

export default Card