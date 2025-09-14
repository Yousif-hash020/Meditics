import React from 'react'
import { FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import { HiOutlineClock } from "react-icons/hi";


function Topbar() {
    return (
        <>

            <div className="flex justify-between items-center space-x-2 text-[13.5px] text-gray-300 font-medium px-8 mb-4 flex-wrap ">
                {/* Time */}
                <div className='flex items-center space-x-2 ml-16'>
                    <HiOutlineClock className="text-[#DBE9A1] w-5 h-5 " />
                    <span> Mon - Fri 8.00 am - 6.00 pm</span>

                </div>
                <div className='ml-30'>
                    <p className='text-gray-300 text-center '>
                        Welcome Mediket hospital and doctors appoinment services</p>
                </div>


                <div className='flex px-4 gap-8'>

                    {/* Email */}
                    <div className="flex items-center space-x-2 ">
                        <FaEnvelope className="text-[#DBE9A1] w-4 h-6" />
                        <span className="cursor-pointer hover:text-blue-500 transition-colors duration-300">
                            info@example.com</span>
                    </div>


                    {/* Call */}
                    <div className="flex items-center space-x-2  ">
                        <FaPhoneAlt className="text-[#DBE9A1] w-4 h-4" />
                        <h1 className=''>
                            <span className="cursor-pointer hover:text-blue-500 transition-colors duration-300">  +208-6666-0112</span>
                        </h1>
                    </div>
                </div>


            </div>


        </>
    )
}

export default Topbar