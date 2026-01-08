import { About } from "./about";
import { Calendar } from "./calendar";
import { Contact } from "./contact";
import { Education } from "./education";
import { Experience } from "./experience";
import { Project } from "./project";

export function Home(){
    return(
        <div>
            <Calendar/>
            <About/>
            <Experience/>
            <Project/>
            <Education/>
            <Contact/>
            
        </div>
    )
}