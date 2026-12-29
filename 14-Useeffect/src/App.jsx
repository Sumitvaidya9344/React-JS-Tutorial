
import { useState } from 'react'
import { useEffect } from 'react'

const App = () => {
  const [a, setA] = useState(0)
  const [b, setB] = useState(0)

  function handleA() {
    console.log("A is increased..")
  }

  function handleB() {
    console.log("B is decreased..")
  }

  useEffect(function(){
    handleA()
    console.log("Useeffect is running...")
  },[a])

  return (
    <div>
      <h1>{a}</h1>
      <h1>{b}</h1>
      <button onClick={()=>{
        
        setA(a+1)
      }}>A</button>

     <button onClick={()=>{
        handleB()
        setB(b-1)
      }}>B</button>
    </div>
  )
}

export default App