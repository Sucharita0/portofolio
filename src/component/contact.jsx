import React, { useRef } from 'react';
import emailjs from '@emailjs/browser';
export function Contact(){
    const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm('service_v0vygpm', 'template_cl2jy4f', form.current, {
        publicKey: 'jYpn1DSXuFJ8N0gGu',
      })
      .then(
        () => {
          console.log('SUCCESS!');
        },
        (error) => {
          console.log('FAILED...', error.text);
        },
      );
    };
    return(
        <>
         <div className=" bg-gray-500 text-white pt-4 pb-8">
           
             <div className="text-center font-bold">
                <h2 className="text-xl sm:text-2xl mt-4 pt-4">Contact</h2>
                </div>
         <div className='flex justify-center items-center pt-4'>
          <form ref={form} onSubmit={sendEmail} className='mt-4 flex flex-col space-y-4 justify-center items-center border border-gray-600 w-[300px] sm:w-[500px] p-8'>
      
      <input type="text" name="name" className='w-2/3 p-3 my-3 rounded-md border border-gray-600 focus:outline-none focus:border-purple-500' placeholder='Your Name'/>
      
      <input type="email" name="email" className='w-2/3 p-3 my-3 rounded-md border border-gray-600 focus:outline-none focus:border-purple-500' placeholder='Your Email'/>
      
      <textarea name="message" placeholder='Message' rows={4} className='my-3 border border-gray-600 focus:outline-none focus:border-purple-500 w-[200px] sm:w-[300px]' />
      <input type="submit" value="Send" className= 'p-3 my-3 border border-gray-600 focus:outline-none focus:border-purple-500 bg-purple-500 rounded-md px-30' placeholder='Your Name'/>
      
    </form>
         </div>
    </div>
        </>
    )
}