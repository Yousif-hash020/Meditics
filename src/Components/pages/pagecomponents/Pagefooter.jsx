import React from 'react'
import { FaFacebookF, FaTwitter, FaYoutube, FaInstagram } from "react-icons/fa";


function Pagefooter() {
    return (
        <>

            <footer className="bg-gradient-to-r from-[#071F37] to-[#253F7D] w-full  text-white flex flex-col  justify-center itmes-center px-8 py-16 relative max-sm:p-0 ">
                {/* Top Section */}

                <div><img src="/Imgs/footer-2-vector.svg" alt="footerimg" className='absolute left-[810px] ' /></div>
                <div className="flex flex-wrap gap-28 justify-center items-center " >
                    {/* Left Section */}
                    <div className='mt-10'>
                        <div className="flex items-center space-x-2  h-[80px] w-[175px]">
                            <img src="/Imgs/logo-white-3.svg" alt="" />
                        </div>
                        <p className="text-gray-300 text-sm mb-6 max-w-sm">
                            It is a long established fact that a reader will be <br />
                            distracted the
                            road readable content of a page when <br /> looking at layout.
                        </p>
                        <h3 className="font-semibold mb-2">Payment Partners:</h3>
                        <div className="flex flex-col  flex-wrap  gap-3">
                            <div className='flex flex-wrap'>
                                <img src="/Imgs/payment-method-1.png" alt="GPay" className="h-8 w-16  rounded object-cover" />
                                <img src="/Imgs/payment-method-2.png" alt="Apple Pay" className="h-8 w-16  ml-2 rounded object-cover" />
                                <img src="/Imgs/payment-method-3.png" alt="PayPal" className="h-8 w-16  ml-2 rounded object-cover" />
                                <img src="/Imgs/payment-method-4.png" alt="Visa" className="h-8 w-16  ml-2 rounded object-cover" />

                            </div>

                            <div className='flex flex-wrap'>

                                <img src="/Imgs/payment-method-5.png" alt="Mastercard" className="h-8 w-16 object-cover  rounded" /></div>
                        </div>
                    </div>

                    {/* Middle Section */}
                    <div className='max-sm:mr-28'>
                        <h3 className="font-bold text-lg mb-4 ">
                            Quick Links
                            <div className="h-[2px] w-10 bg-blue-500 mt-1"></div>

                        </h3>
                        <ul className="space-y-3 text-gray-300">
                            <li className="hover:text-blue-500 cursor-pointer">General Health Check-Ups</li>
                            <li className="hover:text-blue-500 cursor-pointer">Stress & Lifestyle Counseling</li>
                            <li className="hover:text-blue-500 cursor-pointer">Vaccinations & Immunizations</li>
                            <li className="hover:text-blue-500 cursor-pointer">Referral to Specialists</li>
                        </ul>

                    </div>

                    {/* Right Section */}
                    <div className='max-sm:ml-12'>
                        <h3 className="font-bold text-lg mb-4 relative">
                            Join The Newsletter
                            <div className="h-[2px] w-10 bg-blue-500 mt-1"></div>
                        </h3>
                        <p className="text-gray-300 text-sm mb-8 max-w-sm">
                            Want to be notified about our services. Just sign up and we'll send
                            you a notification by email.
                        </p>
                        <div className="flex justify-center items-center relative z-10">
                            <input
                                type="email"
                                placeholder="Your Email Address"
                                className="  w-full rounded-l-full text-black py-3 px-3 bg-white focus:outline-none"
                            />
                            <button className=" mr-4 bg-blue-500 py-3 px-3 rounded-r-full hover:bg-blue-600 transition flex justify-center items-center text-[16px]  ">
                                Subscribe
                            </button>
                        </div>

                    </div>

                </div>

                {/* Bottom Section */}
                <div className="  pt-4 flex flex-col w-full md:flex-row justify-center items-center px-16 items-center text-gray-400 mt-20 ext-sm">

                    <div className='border-t-3 w-[87%] border-gray-500 border-dotted flex justify-between items-center flex-wrap text-white  py-6 '>
                        <p className='text-[12px]'>
                            © <span className="text-blue-600">Meditics</span> 2025 .All Rights
                            Reserved.
                        </p>
                        <div className="flex space-x-4 mt-4 md:mt-0">
                            <div className='w-8 h-8 bg-[#354B76] flex justify-center items-center rounded-[4px] hover:bg-blue-900 transition duration-300'>
                                <FaFacebookF className="hover:text-white cursor-pointer" />
                            </div>

                            <div className='w-8 h-8 bg-[#354B76] flex justify-center items-center rounded-[4px] hover:bg-blue-600 transition duration-300'><FaTwitter className="hover:text-white cursor-pointer " /></div>
                            <div className='w-8 h-8 bg-[#354B76] flex justify-center items-center rounded-[4px] hover:bg-red-600 transition duration-300'><FaYoutube className="hover:text-white cursor-pointer " /></div>
                            <div className='w-8 h-8 bg-[#354B76] flex justify-center items-center rounded-[4px] hover:bg-red-700 transition duration-300'><FaInstagram className="hover:text-white cursor-pointer " /></div>
                        </div>
                        <div className="mt-4 md:mt-0 flex space-x-4 text-[12px]" >
                            <a href="#" className="hover:text-white">Terms of use</a>
                            <a href="#" className="hover:text-white">Privacy</a>
                            <a href="#" className="hover:text-white">Environmental Policy</a>
                        </div>

                    </div>

                </div>


            </footer>

        </>
    )
}

export default Pagefooter