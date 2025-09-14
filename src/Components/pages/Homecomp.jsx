import React from 'react'
import { FaHeart } from "react-icons/fa";

const qualifications = [
  {
    id: 1,
    uni: "Oxford University",
    date: "Jan 2014 - Dec 2018",
    degree: (
      <>
        Bachelor of Medicine & Bachelor <br /> of Surgery (MBBS)
      </>
    ),
  },
  {
    id: 2,
    uni: "Oxford University",
    date: "Jan 2014 - Dec 2018",
    degree: (
      <>
        Bachelor of Medicine & Bachelor <br /> of Surgery (MBBS)
      </>
    ),
  },
  {
    id: 3,
    uni: "Oxford University",
    date: "Jan 2014 - Dec 2018",
    degree: (
      <>
        Bachelor of Medicine & Bachelor <br /> of Surgery (MBBS)
      </>
    ),
  },
  {
    id: 4,
    uni: "Oxford University",
    date: "Jan 2014 - Dec 2018",
    degree: (
      <>
        Bachelor of Medicine & Bachelor <br /> of Surgery (MBBS)
      </>
    ),
  },
];

const awards = [
  "/Imgs/award1.png",
  "/Imgs/award2.png",
  "/Imgs/award3.png",
  "/Imgs/award4.png",
  "/Imgs/award5.png",
  "/Imgs/award6.png",
];

function Homecomp() {
  return (
    <>
      <div>
        <section className="py-16 bg-gray-50">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1 border border-blue-500 rounded-full text-blue-600 font-semibold text-sm">
              <FaHeart className="text-blue-500" />
              My Qualification
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mt-4 max-sm:text-2xl">
              My Qualification & Awards
            </h2>
          </div>

          {/* Qualification Cards */}
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6 px-6 max-sm:grid-cols-1 max-sm:px-4">
            {qualifications.map((q) => (
              <div
                key={q.id}
                className="bg-gray-100 p-6 rounded-xl flex justify-center gap-10 items-center max-sm:flex-col max-sm:items-start max-sm:gap-4"
              >
                <div>
                  <h3 className="font-semibold text-lg max-sm:text-base">
                    {q.uni}
                  </h3>
                  <p className="text-sm text-gray-500">{q.date}</p>
                </div>
                <div className="border-l border-gray-300 pl-4 max-sm:border-l-0 max-sm:pl-0">
                  <p className="font-semibold text-gray-800 max-sm:text-sm">
                    {q.degree}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Awards Strip */}
          <div className="max-w-6xl mx-auto mt-12 bg-gray-100 rounded-xl py-6 flex items-center justify-center px-6 flex-wrap relative max-sm:px-4">
            <div className="flex gap-20 mr-48 flex-wrap max-sm:gap-8 max-sm:mr-0 max-sm:justify-center">
              {awards.map((icon, i) => (
                <img
                  key={i}
                  src={icon}
                  alt="Award"
                  className="h-16 w-auto max-sm:h-12"
                />
              ))}
            </div>
            <button className=" bg-blue-600 absolute -right-0  
                                 text-white px-6 py-11 
                               rounded-r-xl font-semibold 
                             flex items-center flelx-wrap gap-2 
                               hover:bg-blue-700 transition 
                                max-sm:static max-sm:mt-6 max-sm:mx-auto max-sm:rounded-xl
"
            >
              VIEW ALL AWARDS
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M17 7L6 18m5-11.868s5.634-.475 6.488.38c.855.854.38 6.488.38 6.488" />
              </svg>
            </button>

          </div>
        </section>
      </div>
    </>
  );
}

export default Homecomp;
