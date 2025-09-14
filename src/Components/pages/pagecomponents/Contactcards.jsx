import React from 'react'
import { FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
function Contactcards({ imgsrc, text,text2 }) {
    return (
        <>
        <div className='h-[215px] w-[354px] bg-[#F2F2F2] rounded-[15px] shadow-md flex flex-col justify-center items-center ' >
            <div  className='h-16 w-16 bg-blue-500 rounded-full flex justify-center items-center'>
                <img  className ="h-8 w-8"src={imgsrc} alt="" />
            </div>
            <p className=' text-[13.5px] mt-6 hover:text-blue-500 '>
                {text}
            </p>
            <p className=' text-[13.5px]  hover:text-blue-500 '>
                {text2}
            </p>
        </div>
        </>
    )
}

export default Contactcards