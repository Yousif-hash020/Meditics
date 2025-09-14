import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaYoutube, FaInstagram } from "react-icons/fa";

function Teamcards({ imgSrc, title, text, id }) {
  return (
    <Link to={`/team/${id}`}>
      <div className="group m-3 w-[350px] h-[308px] bg-[#F2F2F2] shadow-lg rounded-2xl overflow-hidden text-center flex flex-col items-center border-2 border-transparent transition duration-300 hover:border-blue-500 cursor-pointer">
        
        {/* Profile Image */}
        <div className="relative mt-6">
          <div className="w-31 h-31 rounded-full bg-white flex items-center justify-center transition duration-300 group-hover:bg-blue-500 group-hover:border-blue-500">
            <img
              src={imgSrc}
              alt={title}
              className="w-28 h-28 rounded-full object-cover"
            />
          </div>
        </div>

        <h2 className="text-xl font-semibold mt-4">{title}</h2>
        <p className="text-gray-600 mt-1 text-[14px] px-4">{text}</p>

        {/* Social Links */}
        <div className="flex gap-4 mt-6">
          <FaFacebookF />
          <FaInstagram />
          <FaYoutube />
          <FaTwitter />
        </div>
      </div>
    </Link>
  );
}

export default Teamcards;
