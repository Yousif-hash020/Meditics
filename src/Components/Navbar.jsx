import React, { useState } from "react";
import { FaChevronDown, FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";


function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <div className="flex justify-start relative z-10">
            <div className="bg-white w-[88%] h-[80px] flex flex-row items-center justify-between rounded-xl relative left-20 bottom-[12.5px] text-black flex-wrap 
            max-sm:left-0 max-sm:w-full max-sm:py-4">

                {/* Logo */}
                <div className="w-[360px] h-[80px] flex justify-center items-center max-sm:w-auto max-sm:h-auto">
                    <img src="/Imgs/logo1.png" alt="logo" className="w-[155px] h-[30px]" />
                </div>

                {/* Desktop Navigation */}
                <div className="max-sm:hidden">
                    <ul className="flex justify-start gap-8 text-[16px]">
                        <li>
                            <Link to="/" className="hover:text-blue-500">Home</Link>
                        </li>
                        <li>
                            <Link to="/about" className="hover:text-blue-500">About</Link>
                        </li>

                        {/* Services Dropdown */}
                        <div className="relative group">
                            <button className="flex items-center gap-1 focus:outline-none">
                                Services <FaChevronDown />
                            </button>
                            <ul className="absolute left-0 top-full mt-2 w-48 bg-white rounded-lg shadow-lg opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-300 z-10 pointer-events-auto">
                                <li className="px-4 py-2 hover:text-blue-500 hover:bg-gray-100 border-b">
                                    <Link to="/service">Services</Link>
                                </li>
                                <li className="px-4 py-2 hover:text-blue-500 hover:bg-gray-100">
                                    <Link to="/services">Services Details</Link>
                                </li>
                            </ul>
                        </div>

                        {/* Pages Dropdown */}
                        <div className="relative group">
                            <button className="flex items-center gap-1 focus:outline-none">
                                Pages <FaChevronDown />
                            </button>
                            <ul className="absolute left-0 top-full mt-2 w-48 bg-white rounded-lg shadow-lg opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-300 z-10 pointer-events-auto">
                                <li className="px-4 py-2 hover:text-blue-500 hover:bg-gray-100 border-b">
                                    <Link to="/team">Team</Link>
                                </li>
                                <li className="px-4 py-2 hover:text-blue-500 hover:bg-gray-100">
                                    <Link to="/team/detail">Team Detail</Link>
                                </li>
                            </ul>
                        </div>

                        <li>
                            <Link to="/blogs" className="hover:text-blue-500">Blogs</Link>
                        </li>
                        <li>
                            <Link to="/contact" className="hover:text-blue-500">Contact</Link>
                        </li>
                    </ul>
                </div>

                {/* Desktop Button */}
                <div className="max-sm:hidden">
                    <button className="group bg-[#DBE9A1] text-black mx-20 px-[15px] gap-2 py-3 rounded-[4px] hover:bg-[#041C33] hover:text-[#DBE9A1] transition flex">
                        Book an Appointment
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                            className="w-6 h-6 text-black group-hover:text-[#DBE9A1]">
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

                {/* Mobile Hamburger */}
                <div className="hidden max-sm:flex items-center pr-4">
                    <button onClick={() => setMenuOpen(!menuOpen)}>
                        {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="absolute top-[80px] left-0 w-full bg-white shadow-lg flex flex-col items-center gap-4 py-6 max-sm:flex">
                    <Link to="/" className="hover:text-blue-500" onClick={() => setMenuOpen(false)}>Home</Link>
                    <Link to="/about" className="hover:text-blue-500" onClick={() => setMenuOpen(false)}>About</Link>
                    <Link to="/service" className="hover:text-blue-500" onClick={() => setMenuOpen(false)}>Services</Link>
                    <Link to="/services" className="hover:text-blue-500" onClick={() => setMenuOpen(false)}>Services Details</Link>
                    <Link to="/team" className="hover:text-blue-500" onClick={() => setMenuOpen(false)}>Team</Link>
                    <Link to="/team/detail" className="hover:text-blue-500" onClick={() => setMenuOpen(false)}>Team Detail</Link>
                    <Link to="/blogs" className="hover:text-blue-500" onClick={() => setMenuOpen(false)}>Blogs</Link>
                    <Link to="/contact" className="hover:text-blue-500" onClick={() => setMenuOpen(false)}>Contact</Link>

                    {/* Mobile Button */}
                    <button className="group bg-[#DBE9A1] text-black px-[15px] py-3 rounded-lg hover:bg-[#041C33] hover:text-[#DBE9A1] transition flex gap-2">
                        Book an Appointment
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                            className="w-6 h-6 text-black group-hover:text-[#DBE9A1]">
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
            )}
        </div>
    );
}

export default Navbar;
