
 
 const App = () => {

   const dblClicked = () => {
    console.log("Double clicked")
   }
   return (
     <div>
        <h1>Hi!!</h1>
        <button onClick={() => 
            console.log('Button clicked!')
            }>
                Click Me
        </button>
        <input onChange={() => console.log("Input change")} type="text" placeholder="Enter Name"></input>
        <input onMouseMove={() => console.log("Input change")} type="text" placeholder="Enter Name"></input>
        <button onDoubleClick={dblClicked}>Double Click</button>
     </div>
   )
 }
 
 export default App