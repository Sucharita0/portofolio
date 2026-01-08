import { FaTwitterSquare } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { Link } from "react-router-dom";
export function Footer(){

     const menu = [
        
        {id:"about",label:"About"},
         {id:"skillinfo",label:"Skills"},
          {id:"experience",label:"Experience"},
           {id:"project",label:"Project"},
            {id:"education",label:"Education"}
    ];
    const handleScroll = (sectionId) =>{
        const section = document.getElementById(sectionId);
        if(section){
            section.scrollIntoView({behavior:"smooth"});
        }
    };
    return(
        

    <div className=" bg-gray-900 text-white pt-4 py-10">
           
             <div className="text-center font-bold pt-6">
                <h2>Sucharita Senapati</h2>
                </div>
                <div className="flex flex-wrap justify-center space-x-4 sm:space-x-6 mt-4 py-2">
                    {
                        menu.map((item,index)=>(
                            <button key={index} className="hover:text-purple-500 my-1" onClick={()=>handleScroll(item.id)}>
                                {item.label}
                            </button>
                        ))
                    }
                </div>
                <div className="flex justify-center items-center gap-3 py-5">
                    <span><FaTwitterSquare/></span>
                    <span><FaInstagramSquare/></span>
                    <span><FaFacebook/></span>
                    <span><FaYoutube/></span>
                </div>
                </div>
    )
}