import React from 'react'
import { FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import { HiOutlineClock } from "react-icons/hi";

function Topnav() {
    return (
        <>
            <div className="flex justify-between text-white relative z-10 max-sm:flex-col max-sm:items-center max-sm:gap-2">

                {/* Left Section */}
                <div className="flex justify-center w-[60%] h-6 bg-[#147AF8] [clip-path:polygon(0%_0%,90%_0%,92.5%_95%,0%_95%)] text-white text-[12px] font-semibold 
                max-sm:bg-transparent max-sm:h-auto max-sm:flex-col max-sm:items-center max-sm:py-2 max-sm:gap-2 ">
                    
                    {/* Call */}
                    <div className="flex items-center space-x-2">
                        <FaPhoneAlt className="text-[#DBE9A1] w-4 h-4" />
                        <h1>
                            Help Line:
                            <span className="cursor-pointer hover:text-black transition-colors duration-300">
                                +208-6666-0112
                            </span>
                        </h1>
                    </div>

                    {/* Time */}
                    <div className="flex items-center space-x-2 mr-38 ml-16 max-sm:ml-0 max-sm:mr-0">
                        <HiOutlineClock className="text-white w-5 h-5" />
                        <span>Open Hours: Mon - Fri 8.00 am - 6.00 pm</span>
                    </div>
                </div>

                {/* Right Section (Email) */}
                <div className="max-sm:mb-8">
                    <div className="flex items-center space-x-2 pr-8 text-[12px] pb-3 max-sm:pr-0 max-sm:pb-0">
                        <FaEnvelope className="text-[#DBE9A1] w-4 h-6" />
                        <span className="cursor-pointer hover:text-blue-500 transition-colors duration-300">
                            info@example.com
                        </span>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Topnav
