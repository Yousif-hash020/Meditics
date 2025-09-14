import React from 'react'
import { FaHeart } from "react-icons/fa";
import TestimonialSlider from './pagecomponents/TestimonialSlider';
import Pagehero from './pagecomponents/Pagehero';
import Pagefooter from './pagecomponents/Pagefooter';


const points = [
  {
    id: "01",
    title: "Personalized Patient Care",
    desc: (
      <>
        Our team includes highly trained doctors, nurses, and  specialists, each <br /> dedicated to providing the best possible care.
      </>
    ),
  },
  {
    id: "02",
    title: "World-Class Medical Experts",
    desc: (
      <>
        Our team includes highly trained doctors, nurses, and  specialists, each <br /> dedicated to providing the best possible care.
      </>
    ),
  },
  {
    id: "03",
    title: "Advanced Facilities",
    desc: (
      <>
        Our team includes highly trained doctors, nurses, and  specialists, each <br /> dedicated to providing the best possible care.
      </>
    ),
  },
];


function About() {
  return (
    <>
    <div className='overflow-x-hidden'>

      <Pagehero/>
      <div className="h-[100vh] w-full bg-[url('/Imgs/about-2-vector.svg')] bg-cover bg-center flex justify-center items-center gap-20 max-sm:flex-col max-sm:h-auto">
        <div className="flex justify-center items-center ml-18 max-sm:flex-col">
          <h1 className="bg-blue-500 transform rotate-270 px-30 py-4 rounded-tl-xl rounded-tr-xl absolute right-[1012px] text-white text-2xl font-bold  max-sm:opacity-0 ">
            12+YEAREXPERIENCE
          </h1>
          <img
            src="/Imgs/about-2-img-1.jpg"
            alt=""
            className="w-[418px] h-[484px] object-cover rounded-xl rounded-tr-[200px] max-sm:w-[400px] max-sm:h-[400px] max-sm:rounded-tr-[200px] max-sm:relative max-sm:right-10  border-r-5 border-[#DBE9A1]"
          />
          <img
            src="/Imgs/about-2-img-2.jpg"
            alt=""
            className="w-[200px] h-[230px] rounded-xl absolute mb-28 left-[530px] max-sm:absolute max-sm:left-60 max-sm:top-[600px]"
          />
        </div>

        <div className="flex flex-col ml-2 max-sm:ml-0 max-sm:text-center">
          <h1 className="flex items-center gap-2 text-blue-500 uppercase font-semibold ml-2 max-sm:justify-center">
            <FaHeart className="text-blue-500" />
            About Us
          </h1>
          <h1 className="text-4xl mb-6 ml-2 font-bold max-sm:text-2xl max-sm:ml-0">
            Committed to Your Car <br /> Every Step of the Way
          </h1>
          <p className="text-[13.5px] text-gray-500 ml-3 max-sm:ml-0">
            With a team of world-class doctors, experienced nurses, and dedicated healthcare <br />
            professionals, we are committed to delivering compassionate, high-quality medical care <br />
            to every patient.
          </p>

          <div className="flex mt-8 max-sm:flex-col max-sm:items-center">
            <div>
              <div className="flex py-1 px-3">
                <div className="w-5 h-5 bg-blue-500 rounded-full flex justify-center items-center mt-1">
                  <img src="/Icons/icons8-greater-than-30.png" className="w-2 h-2" alt="" />
                </div>
                <p className="mb-2 px-3 font-semibold">Highly Qualified Specialists</p>
              </div>
              <div className="flex py-1 px-3">
                <div className="w-5 h-5 bg-blue-500 rounded-full flex justify-center items-center mt-1">
                  <img src="/Icons/icons8-greater-than-30.png" className="w-2 h-2" alt="" />
                </div>
                <p className="mb-2 px-3 font-semibold">Safe, Comfortable Environment</p>
              </div>
              <div className="flex py-1 px-3">
                <div className="w-5 h-5 bg-blue-500 rounded-full flex justify-center items-center mt-1">
                  <img src="/Icons/icons8-greater-than-30.png" className="w-2 h-2" alt="" />
                </div>
                <p className="mb-2 px-3 font-semibold">Patient-Centered Approach</p>
              </div>
            </div>
            <div>
              <div className="flex py-1 px-3">
                <div className="w-5 h-5 bg-blue-500 rounded-full flex justify-center items-center mt-1">
                  <img src="/Icons/icons8-greater-than-30.png" className="w-2 h-2" alt="" />
                </div>
                <p className="mb-2 px-3 font-semibold">Advanced Medical Equipment</p>
              </div>
              <div className="flex py-1 px-3">
                <div className="w-5 h-5 bg-blue-500 rounded-full flex justify-center items-center mt-1">
                  <img src="/Icons/icons8-greater-than-30.png" className="w-2 h-2" alt="" />
                </div>
                <p className="mb-2 px-3 font-semibold">24/7 Emergency Services</p>
              </div>
              <div className="flex py-1 px-3">
                <div className="w-5 h-5 bg-blue-500 rounded-full flex justify-center items-center mt-1">
                  <img src="/Icons/icons8-greater-than-30.png" className="w-2 h-2" alt="" />
                </div>
                <p className="mb-2 px-3 font-semibold">Affordable, Transparent Pricing</p>
              </div>
            </div>
          </div>

          <div>
            <div className="flex mt-8 ml-1 mb-8 max-sm:flex-col max-sm:items-center">
              <img src="/Imgs/about-2-author.jpg" className="w-12 h-12 rounded-full" alt="" />
              <h1 className="px-4 font-semibold">
                CEO, Founder Of <br /> CarePoint
              </h1>
              <img src="/Imgs/signature.png" className="relative bottom-2 ml-10" alt="" />
            </div>

            <div className="relative right-18 max-sm:static max-sm:flex max-sm:justify-center">
              <button className="group bg-[#DBE9A1] max-sm:mb-8 text-black mx-20 px-[15px] gap-2 py-3 rounded-[4px] hover:bg-[#041C33] hover:text-[#DBE9A1] transition flex">
                More About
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


      <div className="h-[100vh] bg-gradient-to-r from-[#0B223B] to-[#203B80] relative overflow-hidden max-sm:h-auto">
        {/* Background Vectors */}
        <img
          src="/Imgs/why-choose-vector-1.svg"
          className="absolute top-0 left-0 h-full w-[75%] object-cover z-0 max-sm:hidden"
          alt=""
        />
        <img
          src="https://meditics.temptics.com/assets/img/why-choose-vector-2.svg"
          className="absolute bottom-0 right-0 h-[60vh] w-auto object-contain z-0 max-sm:hidden "
          alt=""
        />

        {/* Section */}
        <section className="text-white py-16 px-6 md:px-20 relative z-10">
          <div className="flex justify-between items-center gap-28 ml-40 
                    max-sm:flex-col max-sm:ml-0 max-sm:gap-2">

            {/* LEFT: Images */}
            <div className="relative z-20 max-sm:flex max-sm:flex-col max-sm:items-center">
              <img
                src="/Imgs/why-choose-img-1.jpg"
                className="h-[481px] w-[418px] object-cover rounded-lg shadow-lg max-sm:w-[90%] max-sm:h-auto "
                alt=""
              />

              <div className="h-[420px] w-[300px] border-8 border-[#DBE9A1] absolute bottom-[-20px] left-[133px] rounded-xl -z-10 
                        max-sm:absolute max-sm:bottom-55">
              </div>

              <img
                src="/Imgs/why-choose-img-2.jpg"
                className="h-[215px] w-[238px] object-cover rounded-lg shadow-lg absolute -bottom-10 -right-10 
                      max-sm:mt-6 max-sm:relative max-sm:bottom-30 max-sm:left-28 "
                alt=""
              />

              <img
                src="/Imgs/why-choose-img-vector.svg"
                className="h-[120px] w-[120px] object-cover shadow-lg absolute bottom-96 -left-6 -z-10 
                     max-sm:hidden"
                alt=""
              />
            </div>

            {/* RIGHT: Text Content */}
            <div className="flex-1 max-sm:px-4">
              {/* Header */}
              <div className="mb-10  max-sm:mb-6">
                <div className="flex items-center text-blue-300 uppercase font-semibold justify-start">
                  <FaHeart className="text-blue-400" />
                  Why Choose Us
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mt-3 leading-snug">
                  Where Compassion Meets <br className="max-sm:hidden" /> Excellence
                </h2>
                <p className="mt-4 text-gray-300 text-[13.5px]">
                  That’s why we are committed to delivering world-class medical
                  services with compassion, <br className="max-sm:hidden" /> innovation, and integrity — putting your
                  health and comfort first.
                </p>
              </div>

              {/* Points */}
              <div className="space-y-8 max-sm:space-y-6">
                {points.map((item) => (
                  <div key={item.id} className="flex items-start gap-4 max-sm:gap-3">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-white text-blue-700 flex items-center justify-center font-bold shadow">
                      {item.id}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">{item.title}</h3>
                      <p className="text-gray-300 text-sm mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Button */}
              <div className="mt-10 flex justify-center max-sm:mt-6">
                <button className="px-6 py-3 flex border border-blue-400 rounded-md text-white font-semibold hover:bg-blue-500 hover:text-white transition">
                  Appointment Now
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="w-6 h-6 text-white ml-2"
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
        </section>
      </div>


      <div className='bg-[#F2F2F2]   relative overflow-hidden '>

        <img
          src="/Imgs/feedback-2-vector-1.svg"
          className="absolute top-40 left-0   object-cover z-0 max-sm:hidden"
          alt=""
        />

        <img
          src="/Imgs/feedback-2-vector-2.svg"
          className="absolute bottom-17 right-18 object-contain z-0 max-sm:hidden"
          alt=""
        />

        <div className="flex justify-center items-center max-sm:flex-col max-sm:justify-center max-sm:items-center max-sm:mt-20">
          <div className="relative left-54 bottom-16 max-sm:static max-sm:text-center">
            <div className="flex items-center gap-2 text-blue-500 uppercase font-semibold max-sm:justify-center">
              <FaHeart className="text-blue-500" />
              PATIENT SAYS
            </div>
            <h2 className="text-5xl md:text-4xl font-bold mt-3 leading-snug max-sm:text-2xl">
              Happy Patients says
            </h2>
            <p className="mt-4 text-[13.5px] max-sm:text-sm max-sm:px-4">
              Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa <br /> mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, <br /> mattis ligula consec.
            </p>
          </div>

          <div className="relative top-16 left-55 py-10 max-sm:static max-sm:mt-6">
            <TestimonialSlider />
          </div>
        </div>

      </div>

      <div className="h-[100vh] flex justify-center items-center ml-43 overflow-hidden mt-20 max-sm:flex-col max-sm:ml-0 max-sm:mt-10 max-sm:h-auto">
        {/* Left Content */}
        <div className="flex flex-col max-sm:px-4 max-sm:text-center">
          <h1 className="flex items-center gap-2 text-blue-500 uppercase font-semibold ml-2 max-sm:justify-center">
            <FaHeart className="text-blue-500" /> Your Health, Your Convenience
          </h1>

          <h1 className="text-4xl mb-6 ml-2 font-bold max-sm:text-2xl max-sm:ml-0">
            Consult Your Doctor Online <br /> — Anytime, Anywhere
          </h1>

          <p className="text-[13.5px] text-gray-500 ml-3 max-sm:ml-0 max-sm:text-sm">
            Say goodbye to long queues and unnecessary travel. With our secure video
            consultation <br /> service, you can now talk to experienced doctors from
            the comfort of your home..
          </p>

          {/* Features */}
          <div className="flex mt-8 max-sm:flex-col max-sm:items-start">
            <div>
              <div className="flex py-1 px-3">
                <div className="w-5 h-5 bg-blue-500 rounded-full flex justify-center items-center mt-1">
                  <img
                    src="/Icons/icons8-greater-than-30.png"
                    className="w-2 h-2"
                    alt=""
                  />
                </div>
                <p className="mb-2 px-3 font-semibold">
                  Speak with certified specialists in real time
                </p>
              </div>

              <div className="flex py-1 px-3">
                <div className="w-5 h-5 bg-blue-500 rounded-full flex justify-center items-center mt-1">
                  <img
                    src="/Icons/icons8-greater-than-30.png"
                    className="w-2 h-2"
                    alt=""
                  />
                </div>
                <p className="mb-2 px-3 font-semibold">
                  Easy appointment booking via mobile or web
                </p>
              </div>

              <div className="flex py-1 px-3">
                <div className="w-5 h-5 bg-blue-500 rounded-full flex justify-center items-center mt-1">
                  <img
                    src="/Icons/icons8-greater-than-30.png"
                    className="w-2 h-2"
                    alt=""
                  />
                </div>
                <p className="mb-2 px-3 font-semibold">
                  Private, secure, and confidential video calls
                </p>
              </div>

              <div className="flex py-1 px-3">
                <div className="w-5 h-5 bg-blue-500 rounded-full flex justify-center items-center mt-1">
                  <img
                    src="/Icons/icons8-greater-than-30.png"
                    className="w-2 h-2"
                    alt=""
                  />
                </div>
                <p className="mb-2 px-3 font-semibold">
                  Available 7 days a week, including evenings
                </p>
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex relative max-sm:flex-col max-sm:gap-4 max-sm:items-center max-sm:mt-6">
            <div className="relative right-16 top-5 max-sm:static">
              <button className="group bg-blue-500 text-white mx-20 px-[15px] gap-2 py-3 rounded-[4px] hover:bg-[#DBE9A1] hover:text-[black] transition flex">
                Book A Video Call
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="w-6 h-6 text-white group-hover:text-[black]"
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

            <div className="relative top-5 right-51 max-sm:static">
              <button className="group bg-white text-black mx-20 px-[15px] gap-2 py-3 rounded-[4px] hover:bg-[#041C33] hover:text-[white] outline outline-[#041C33] transition flex">
                See Available Doctors
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="w-6 h-6 text-black group-hover:text-[white]"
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

        {/* Right Side Image */}
        <div className="relative bottom-38 right-30 max-sm:static max-sm:mt-10 max-sm:flex max-sm:justify-center">
          <div className="relative top-70 left-120 bg-[#DBE9A1] h-20 w-20 rounded-full flex justify-center items-center max-sm:opacity-0">
            <img
              src="/Icons/icons8-video-call-64.png "
              alt=""
              className="w-10 h-10 transform rotate-45"
            />
          </div>

          <img
            src="/Imgs/inner-video-call-img-2.png"
            className="relative left-2 top-50 h-[190px] w-[186]  max-sm:w-[150px] max-sm:h-[150px] max-sm:relative max-sm:left-30 max-sm:top-2 max-sm:mx-auto"
            alt=""
          />

          <img
            src="/Imgs/inner-video-call.png"
            className="bg-[#2D4686] rounded-bl-xl rounded-full w-[536px] h-[540px] max-sm:w-[300px] max-sm:h-[300px] max-sm:mx-auto max-sm:mb-10"
            alt=""
          />
        </div>
      </div>

      <div>
        < Pagefooter />
      </div>

    </div>
    </>
  )
}

export default About