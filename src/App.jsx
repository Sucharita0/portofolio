import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { About } from "./component/about"

import { Calendar } from "./component/calendar"
import { Contact } from "./component/contact"
import { Education } from "./component/education"
import { Experience } from "./component/experience"
import { Footer } from "./component/footer"
import { Project } from "./component/project"
import { Skillinfo } from "./component/skillinfo"
import { Home } from "./component/home";





function App() {
  

  return (
    <div className="max-w-[1400px] w-full mx-auto overflow-x-auto">
     

    <Router>
       <Calendar/>
       <Routes>
         
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About/>} />
        l<Route path="/skillinfo" element={<Skillinfo/>}/>
          <Route path="/experience" element={ <Experience/>}/>
          <Route path="/project" element={<Project/>}/>
          <Route path="/education" element={ <Education/>}/>
          <Route path="/contact" element={ <Contact/>} />
       </Routes>
    </Router>

   
    <Footer/>
       </div> 
    
  )
}

export default App

    
   
    
   
