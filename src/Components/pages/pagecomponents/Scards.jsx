import React from "react";
import { Link } from "react-router-dom";
import { GiMicroscope } from "react-icons/gi";

function Scards({ id, imgSrc, title, text }) {
  return (
    <Link to={`/service/${id}`}>
      <div className="relative w-[320px] h-[350px] bg-[#F2F2F2] shadow-lg rounded-2xl overflow-hidden m-3 mb-10 cursor-pointer hover:shadow-xl transition">
        {/* Top Image */}
        <img
          src={imgSrc}
          alt={title}
          className="w-[100%] h-[160px] object-cover"
        />

        {/* Icons Row */}
        <div className="flex items-center justify-between px-5 mt-[-25px]">
          <div className="bg-white p-3 rounded-full shadow-md">
            <GiMicroscope className="text-[20px] text-blue-500" />
          </div>

          {/* Arrow Button */}
          <button className="w-10 h-10 bg-blue-600 text-white flex items-center justify-center rounded-full shadow-md hover:bg-blue-700 transition">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M5 12h14" />
              <path d="M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-5">
          <h2 className="text-xl font-bold mb-3">{title}</h2>
          <p className="text-gray-600 text-sm">{text}</p>
        </div>
      </div>
    </Link>
  );
}

export default Scards;
