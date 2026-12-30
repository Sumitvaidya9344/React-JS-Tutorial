import { Route, Routes } from "react-router-dom"
import Navbar from "./Components/Navbar"
import Home from "./Pages/Home"
import About from "./Pages/About"
import Courses from "./Pages/Courses"
import Product from "./Pages/Product"
import NotFound from "./Pages/NotFound"
import Men from "./Pages/Men"
import Women from "./Pages/Women"
import CourseDetails from "./Pages/CourseDetails"
import Navbar2 from "./Components/Navbar2"

const App = () => {
  
  return (
    
    <div className="h-screen bg-black text-white">
      
      <Navbar/>
      <Navbar2/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/courses' element={<Courses/>}/>
        <Route path='/courses/:courseId' element={<CourseDetails/>}/>

        <Route path='/product' element={<Product/>}>
         <Route path='men' element={<Men/>}/>
         <Route path='women' element={<Women/>}/>
        </Route>

        <Route path='*' element={<NotFound/>}/>
      </Routes>
    </div>
  )
}

export default App