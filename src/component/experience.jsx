
export function Experience(){
    return(
        
         <div className=" bg-green-950 text-white pt-4 pb-8">
           
             <div className="text-center font-bold">
                <h2 className="text-xl sm:text-2xl mt-4 pt-4">Experience</h2>
                
                <p className="mt-7 pt-2">A collection of my work experience and expertise role i have taken in various institution</p>

        </div>

            <div className="flex-col md:flex flex-row items-center justify-center mt-3 pb-8">
        <div className="mt-7 border-2 border-gray-200 rounded-2xl  p-3 m-2 md:w-[400px]">

            <div className="flex items-center gap-3"><img src="r1.avif" alt="" width={60} height={60} className="bg-white rounded-2xl"/>
            <h1 className="text-2xl font-bold">Frontend Intern</h1>
            
            </div>
            
            <p className="mt-2 text-sm font-bold">Bengaluru,Karnatak,India</p>
            <p className="mt-1 text-[10px] font-bold">Mar 2025-Aug 2025</p>
            <p className="mt-3 font-sans font-stretch-condensed">I was interning as a React developer, building responsive UIs and integrating APIs to sharpen frontend skills.</p>
            

        </div>

        <div className="mt-7 border-2 border-2 border-gray-200 rounded-2xl p-3 m-2 md:w-[400px]">
            <div className="flex items-center gap-3"><img src="v2.png" alt="" width={60} height={60} className="bg-white rounded-2xl"/>
            <h1 className="text-2xl font-bold">Software Intern</h1>
            
            </div>
            
            <p className="mt-2 text-sm font-bold">Noida, Uttar Pradesh, India</p>
            <p className="mt-1 text-[10px] font-bold">April 2024 -  Sept 2024</p>
            <p className="mt-3 font-sans font-stretch-condensed">This internship is helping my frontend skills and gain hands-on experience with real-world development.</p>
            

        </div>
           </div>
        </div>
        
        
    )
}