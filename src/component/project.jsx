import { useState } from 'react'
import {projects} from './constant'
export function Project(){
    const[selectedProject, setSelectedProject] = useState(null);

    const handleOpenModal = (pro) =>{
        setSelectedProject(pro);
    }
    const handleCloseModal = () =>{
        setSelectedProject(null);
    };
    return(
        <>
         <div className=" bg-gray-600 text-white pt-4 pb-8">
           
             <div className="text-center font-bold">
                <h2 className="text-xl sm:text-2xl mt-4 pt-4">Projects</h2>
                
                <p className="mt-7 pt-2"> React projects showcase responsive, real-world applications with clean UI, smooth API integration, and professional presentation.</p>

        </div>
        <div className="grid gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 pt-10 px-8 sm:px-12 md:px-15 py-10 overflow-hidden">
            {
                projects.map((ite)=>(
                    <div key={ite.id} onClick={()=>handleOpenModal(ite)} className='border border-white bg-gray-900 rounded-2xl text-center text-sm font-bold'>
                        <div className='p-4'>
                            <img src={ite.image} className='w-full rounded-xl'/>
                        </div>
                        <div className='p-6'>
                            <h3 className='text-2xl font-bold text-white mb-2'>{ite.title}</h3>
                            <p className='text-gray-500 mb-4 pt-4 line-clamp-3'>{ite.description}</p>
                            <div className='mb-4'>
                                {ite.tags.map((tag,index)=>(
                                    <span key={index} className='px-2 py-2'>
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                ))
            }
        </div>
        {
            selectedProject && (
                <div className='fixed inset-0 z-500 bg-gray-900 px-2 border-1 w-full h-full mx-auto'>
                    <div className='flex justify-end p-4'>
                        <button onClick={handleCloseModal} className='text-black w-10 bg-purple-100'>&times;</button>
                    </div>
                    <div className='p-4'>
                            <img src={selectedProject.image} className='w-full h-58 object-cover rounded-xl'/>
                        </div> 
                        <div className='p-6'>
                            <h3 className='text-2xl font-bold text-white mb-2'>{selectedProject.title}</h3>
                            <p className='text-gray-500 mb-4 pt-4 line-clamp-3'>{selectedProject.description}</p>
                            <div className='mb-4'>
                                {selectedProject.tags.map((tag,index)=>(
                                    <span key={index} className='px-2 py-2'>
                                        {tag}
                                    </span>
                                ))}
                            </div>
                            <div className='flex gap-4'>
                                <a href={selectedProject.github} target='_blank' className='w-60 bg-purple-400 text-gray-900 p-2'>view code</a>
                                  <a href={selectedProject.webapp} target='_blank' className='w-60 bg-purple-400 text-gray-900 p-2'>view live</a>

                            </div>
                </div>
                </div>

                )
            
        }
        </div>
        </>
    )
}