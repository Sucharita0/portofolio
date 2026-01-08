import { Skills } from "./skills";

export function Skillinfo(){
    return(
        <div className="flex items-center justify-center bg-gray-800 text-white pt-5 pb-10">
            <div className="text-center font-bold ">
                <h2 className="text-xl sm:text-2xl mt-4">Skills</h2>
                
                <p className="mt-7">A collection of my technical skills and expertise honed through various projects and experience</p>
            
            <div className="flex flex-wrap border-2 border-purple-900 p-10 w:-[400px] md:w-[600px] gap-4 items-center justify-center mt-8 rounded-2xl">
                {
                    Skills.map((item)=>{
                        return <div key={item.name} className="w-[100px] h-[50px] md:w-[140px] h-[70px] border-purple-900  border-2 rounded-2xl flex items-center justify-center gap-1">
                                {item.name}
                                <span className="">{item.logo}</span>
                        </div>
                    })
                }
            </div>
            </div>
        </div>
    )
}