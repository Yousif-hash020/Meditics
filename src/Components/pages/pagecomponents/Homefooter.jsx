import React from 'react'
import {
  Facebook,
  Twitter,
  Youtube,
  Instagram,
} from "lucide-react";

function Homefooter() {
  return (
    <footer className="bg-[#0B2339] text-gray-300 pt-12 pb-6 ">
      {/* Wrapper with 70% width */}
      <div className="w-[70%] py-16 mx-auto flex flex-col max-sm:w-[90%]">
        
        <div className="flex flex-wrap gap-10 max-sm:flex-col max-sm:gap-8 py-10">
          {/* Brand + Newsletter */}
          <div className='max-sm:w-full'>
            <h2 className="text-2xl font-bold text-white gap-2">
              <img src="/Imgs/logo-white-3.svg" className='mb-4' alt="" />
            </h2>
            <p className=" text-sm">
              It is a long established fact that a reader will be dsitacted <br /> distracted
              by the readable content of a page when looking at layout. 
            </p>

            {/* Newsletter */}
            <form className="mt-6 mb-8 flex bg-white w-full rounded-full overflow-hidden max-w-sm max-sm:max-w-full">
              <input
                type="email"
                placeholder="Your Email Address"
                className="flex px-4 py-2 text-gray-700 w-full outline-none"
              />
              <button className=" py-2 bg-blue-600 text-white px-8 font-medium hover:bg-blue-700 transition">
                SUBSCRIBE 
              </button>
            </form>

            {/* Social Icons */}
            <div className="flex gap-3 mt-6">
              <a href="#" className="bg-gray-700 p-2 rounded hover:bg-blue-600">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="bg-gray-700 p-2 rounded hover:bg-blue-600">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="bg-gray-700 p-2 rounded hover:bg-blue-600">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="#" className="bg-gray-700 p-2 rounded hover:bg-blue-600">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className='max-sm:w-full'> 
            <h3 className="text-lg font-semibold text-white mb-4 border-b-2 border-blue-500 inline-block pb-1">
              Quick Links
            </h3>
            <ul className="space-y-4 text-sm">
              <li><a href="#">General Health Check-Ups</a></li>
              <li><a href="#">Stress & Lifestyle <br /> Counseling</a></li>
              <li><a href="#">Vaccinations & <br /> Immunizations</a></li>
              <li><a href="#">Referral to Specialists</a></li>
            </ul>
          </div>

          {/* Company */}
          <div className='ml-10 max-sm:ml-0 max-sm:w-full'>
            <h3 className="text-lg font-semibold text-white mb-4 border-b-2 border-blue-500 inline-block pb-1">
              Company
            </h3>
            <ul className="space-y-4 text-sm">
              <li><a href="#">Home</a></li>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Pages</a></li>
              <li><a href="#">Blog</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className='ml-10 max-sm:ml-0 max-sm:w-full'>
            <h3 className="text-lg font-semibold text-white mb-4 border-b-2 border-blue-500 inline-block pb-1">
              Contact
            </h3>
            <p className="text-sm space-y-4">102/ B Street, New Elephant,<br /> Sandigo, USA</p>
            <p className="mt-3 text-sm">
              <span className="font-semibold text-[16px] text-white space-y-4">Email Us</span><br />
              info@exmple.com
            </p>
            <p className="mt-3 text-sm space-y-4">
              <span className="font-semibold text-[16px] text-white">Call Now</span><br />
              +208-6666-0112
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-600 mt-10 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 max-sm:text-center">
            <p className="text-sm">
              © <span className="text-blue-400">Meditics</span> 2025. All Rights Reserved.
            </p>

            {/* Payment Icons */}
            <div className="flex gap-3 max-sm:justify-center max-sm:flex-wrap">
              <img src="https://meditics.temptics.com/assets/img/payment-method-1.png" alt="GPay" className="h-6" />
              <img src="https://meditics.temptics.com/assets/img/payment-method-2.png" alt="ApplePay" className="h-6" />
              <img src="https://meditics.temptics.com/assets/img/payment-method-3.png" alt="PayPal" className="h-6" />
              <img src="https://meditics.temptics.com/assets/img/payment-method-4.png" alt="Visa" className="h-6" />
              <img src="https://meditics.temptics.com/assets/img/payment-method-5.png" alt="MasterCard" className="h-6" />
            </div>

            {/* Footer Links */}
            <div className="flex gap-4 text-sm max-sm:justify-center max-sm:flex-wrap">
              <a href="#">Terms of use</a>
              <a href="#">Privacy</a>
              <a href="#">Environmental Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Homefooter;
