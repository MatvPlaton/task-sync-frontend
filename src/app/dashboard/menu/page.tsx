'use client'
import { Setting2 } from "iconsax-reactjs";
import { Calendar } from "iconsax-reactjs";
import { TimerStart } from "iconsax-reactjs";
import { SaveAdd } from "iconsax-reactjs";
import Link from "next/link";


export default function Menu() {
    return (
      <div className="grid grid-cols-2 grid-rows-2 w-fit p-4 gap-4 mx-auto mt-40
                      text-[2rem] font-lexend font-semibold ">
      <Link className="group flex items-center justify-center p-4 bg-white rounded-xl shadow 
                transition-all duration-300 ease-out
                focus-within:ring-2 focus-within:ring-black focus-within:ring-offset-2
                hover:ring-2 hover:ring-black hover:ring-offset-2
                cursor-pointer outline-none" href={'/dashboard/settings'}>          
                <Setting2 size={48} className="mr-4"/> Settings
      </Link>
        
        <div className="group flex items-center justify-center p-4 bg-white rounded-xl shadow 
                transition-all duration-300 ease-out
                focus-within:ring-2 focus-within:ring-black focus-within:ring-offset-2
                hover:ring-2 hover:ring-black hover:ring-offset-2
                cursor-pointer outline-none" >
                <Calendar size={48} variant='Bulk' className="mr-4"/> Tasks
      </div>
        
      <div className="group flex items-center justify-center p-4 bg-white rounded-xl shadow 
                transition-all duration-300 ease-out
                focus-within:ring-2 focus-within:ring-black focus-within:ring-offset-2
                hover:ring-2 hover:ring-black hover:ring-offset-2
                cursor-pointer outline-none">    
                <TimerStart size={48} className="mr-4"/> Pomodoro
      </div>
        
      <div className="group flex items-center justify-center p-4 bg-white rounded-xl shadow 
                transition-all duration-300 ease-out
                focus-within:ring-2 focus-within:ring-black focus-within:ring-offset-2
                hover:ring-2 hover:ring-black hover:ring-offset-2
                cursor-pointer outline-none">    
                <SaveAdd size={48} className="mr-4"/> Time blocking
      </div>

      </div>
    );
  }