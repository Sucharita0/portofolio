import { useState } from "react";

import { FaLinkedin } from "react-icons/fa";
import { IoLogoGithub } from "react-icons/io";
import { IoMdMenu } from "react-icons/io";
import { RxCross2 } from "react-icons/rx";
import { Link } from "react-router-dom";



export function Calendar(){
        const[isOpen,setIsOpen] = useState(false);
         const[active,setActive] = useState("");

        
            
            
        

         const menu = [
              
         {path:"/",label:"Home"},
        {path:"/about",label:"About"},
         {path:"/skillinfo",label:"Skills"},
          {path:"/experience",label:"Experience"},
           {path:"/project",label:"Project"},
            {path:"/education",label:"Education"},
    ];

    return(
        <>
           <nav className=" fixed top-0 w-full z-50 p-4 bg-[black]">
            <div className="flex justify-between items-center text-[white]">
             <div className="text-lg font-semibold cursor-pointer">
          <span className="text-[#8245ec]">&lt;</span>
          <span className="text-white">Sucharita</span>
          <span className="text-[#8245ec]">/</span>
          <span className="text-white">Senapati</span>
          <span className="text-[#8245ec]">&gt;</span>
        </div>
             
                {/* desktop */}
            <div className="hidden sm:block">
                <ul className="hidden sm:flex sm:space-x-8 text-gray-300">
                {
                    menu.map((item,index)=>(
                        <li  className={`cursor-pointer hover:text-[#1c0080] ${
                            active === item.path ? "text-[#1c0080]" : ""
                        }`} key={index}>
                            <button>
                               <Link to={item.path}> {item.label}</Link>
                            </button>
                        </li>
                    ))
                }
               </ul>
               </div>
                    {/*icon menu*/}
                    <div className="hidden sm:flex gap-4">

                <a href="https://www.linkedin.com/in/sucharita-senapati-a5099a234" target="_blank"><FaLinkedin className="cursor-pointer hover:text-[#dedde4] size={24}"/></a>

                <a href="https://github.com/Sucharita0" target="_blank"><IoLogoGithub className="cursor-pointer hover:text-[#d1cede] size={24}"/></a>
                </div>
               
                <div className="block sm:hidden">
                    {
                        isOpen ? 
                            (<RxCross2 className="text-3xl text-[#8245ec]" onClick={()=>setIsOpen(false)}/>) :
                            
                               ( <IoMdMenu className="text-3xl text-[#8245ec]" onClick={()=>setIsOpen(true)}/>)
                            
                        
                    }
                </div>

            
               
                </div>
                </nav>

            
          

             {/*mobile */}
             <div className={`${isOpen ? "block" : "hidden"} bg-gray-200 p-2 mt-14`}>
                
                 <ul className="flex flex-col  items-center space-y-8 text-[black] ">
                {
                    menu.map((item,index)=>(
                        <li  className={`cursor-pointer hover:text-[#1c0080] ${
                            active === item.path ? "text-[#1c0080]" : ""
                        }`} key={index}>
                            <button onClick={()=>handleClick(item.path)}>
                                {item.label}
                            </button>
                        </li>
                    ))
                }
                     <div className="block sm:flex gap-y-6">
                <FaLinkedin className="cursor-pointer hover:text-[#dedde4] size={24}"/>
                <IoLogoGithub className="cursor-pointer hover:text-[#d1cede] size={24}"/>
                </div>

                </ul>
            </div>

            </>
        
    )
}