
 
 const App = () => {
  function handleSubmit(e){
    e.preventDefault()
    console.log("Form Submitted")
  }
   return (
     <div>
      <form onSubmit={(e) => {
        handleSubmit(e);
      }}>
        <input type="text" placeholder="Enter Name"/>
        <button type="submit">submit</button>
      </form>
     </div>
   )
 }
 
 export default App