 

const Card = (props) => {
  return (
    <div className="card">
        <img  className="img" src={props.image} alt="Profile"/>
        <h2>{props.user}</h2>
        <p>{props.info}</p>
        <button>{props.button}</button>
    </div>
  )
}

export default Card