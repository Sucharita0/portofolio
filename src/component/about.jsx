
export function About(){
    return(
        <div className="flex flex-col mt-0 sm:flex sm:flex-row justify-around items-center bg-gray-600 overflow-x-auto sm:mt-15 text-white sm:pb-10 pb-2">
            <div className="w-80 order-2 sm:order-1">
                <h1 className=" text-xl sm:text-2xl font-bold mt-20 text-center">Hi, I am</h1>
                <h2 className=" text-2xl sm:text-3xl font-bold ml-10 text-center mt-2">Sucharita Senapati</h2> 
                <h3 className="text-sm sm:text-xl text-center mt-3">I am a <span className="text-purple-600 text-sm sm:text-xl">Frontend Developer</span></h3>
                <p className=" text-center mt-6 font-semibold text-[11px] sm:text-sm">I am a frontend developer with over 1 years of experience in
            building scalable web applications.I specialize in the Reactjs and other
            modern technologies to create seamless user experiences and
            efficient solutions.</p>
            <a href="resume.pdf" target="_blank"><button className="bg-purple-500 sm:ml-30 mt-5 ml-31 p-3 mb-3 rounded-full text-[10px]">DOWNLOAD CV</button></a>
            </div>
            <div className="order-1 sm:order-2">
                <img className= "w-50 h-50 sm:w-90 sm:h-90 mt-20 sm:mt-5 rounded-full" src="a1.jpg" alt=""/>
            </div>
        </div>
    )
}