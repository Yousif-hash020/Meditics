import React, { useState } from 'react';
import { FaChevronDown, FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";

function Pagenav() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <div className="flex justify-start">
            <div className="bg-white w-[88%] h-[80px] flex flex-row items-center justify-between relative bottom-[6.5px] text-black flex-wrap 
                            max-sm:w-full max-sm:h-auto max-sm:flex-col max-sm:gap-4 max-sm:py-4 max-sm:bg-blue-500 max-sm:text-white">

                {/* Logo */}
                <div className="w-[320px] h-[80px] bg-blue-600 flex justify-center items-center 
                                max-sm:w-full max-sm:h-[60px] max-sm:bg-blue-500">
                    <img
                        src="/Imgs/logo-white-2.svg"
                        alt=""
                        className="w-[155px] h-[30px] ml-30 max-sm:ml-0"
                    />
                </div>

                {/* Hamburger Button */}
                <div
                    className="hidden max-sm:flex absolute top-6 right-6 text-2xl cursor-pointer"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    {menuOpen ? <FaTimes /> : <FaBars />}
                </div>

                {/* Navigation + Button */}
                <div
                    className={`flex items-center gap-8 max-sm:flex-col max-sm:w-full max-sm:mt-4 ${
                        menuOpen ? "max-sm:flex" : "max-sm:hidden"
                    }`}
                >
                    <ul className="flex justify-start gap-8 text-[16px] 
                                   max-sm:flex-col max-sm:items-center max-sm:gap-4">
                        <li>
                            <Link to="/" className="hover:text-gray-200" onClick={() => setMenuOpen(false)}>Home</Link>
                        </li>
                        <li>
                            <Link to="/about" className="hover:text-gray-200" onClick={() => setMenuOpen(false)}>About</Link>
                        </li>

                        {/* Services Dropdown */}
                        <div className="relative group">
                            <button className="flex items-center gap-1 focus:outline-none">
                                Services <FaChevronDown />
                            </button>
                            <ul className="absolute left-0 top-full mt-2 w-48 bg-white text-black rounded-lg shadow-lg opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-300 z-10 pointer-events-auto">
                                <li className="px-4 py-2 hover:text-blue-500 hover:bg-gray-100 border-b last:border-b-0">
                                    <Link to="/service" onClick={() => setMenuOpen(false)}>Services</Link>
                                </li>
                                <li className="px-4 py-2 hover:text-blue-500 hover:bg-gray-100">
                                    <Link to="/services" onClick={() => setMenuOpen(false)}>Services Details</Link>
                                </li>
                            </ul>
                        </div>

                        {/* Pages Dropdown */}
                        <div className="relative group">
                            <button className="flex items-center gap-1 focus:outline-none">
                                Pages <FaChevronDown />
                            </button>
                            <ul className="absolute left-0 top-full mt-2 w-48 bg-white text-black rounded-lg shadow-lg opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-300 z-10 pointer-events-auto">
                                <li className="px-4 py-2 hover:text-blue-500 hover:bg-gray-100 border-b last:border-b-0">
                                    <Link to="/team" onClick={() => setMenuOpen(false)}>Team</Link>
                                </li>
                                <li className="px-4 py-2 hover:text-blue-500 hover:bg-gray-100">
                                    <Link to="/team/detail" onClick={() => setMenuOpen(false)}>Team Detail</Link>
                                </li>
                            </ul>
                        </div>

                        <li>
                            <Link to="/blogs" className="hover:text-gray-200" onClick={() => setMenuOpen(false)}>Blogs</Link>
                        </li>
                        <li>
                            <Link to="/contact" className="hover:text-gray-200" onClick={() => setMenuOpen(false)}>Contact</Link>
                        </li>
                    </ul>

                    {/* Button */}
                    <div className="max-sm:mt-2">
                        <button className="group bg-[#DBE9A1] text-black mx-20 px-[15px] gap-2 py-3 rounded-[4px] hover:bg-[#041C33] hover:text-[#DBE9A1] transition flex max-sm:mx-0">
                            Book an Appointment
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                className="w-6 h-6 text-black group-hover:text-[#DBE9A1]"
                            >
                                <path
                                    fill="none"
                                    stroke="currentColor"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="1.5"
                                    d="M17 7L6 18m5-11.868s5.634-.475 6.488.38c.855.854.38 6.488.38 6.488"
                                />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Pagenav;
