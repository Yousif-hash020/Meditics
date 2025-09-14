import React from 'react'
import { FaNotesMedical, FaPrayingHands, FaUserMd, FaHeart } from "react-icons/fa";
import Homecomp from './pages/Homecomp';
import Homeslider1 from './pages/Homeslider1';
import Homeblogs from './pages/pagecomponents/Homeblogs';
import Homecontact from './pages/pagecomponents/Homecontact';
import Homefooter from './pages/pagecomponents/Homefooter';
import Navbar from './Navbar';
import Topnav from './Topnav';
import Heroslider from './pages/pagecomponents/Heroslider';
import Homeslider2 from './pages/pagecomponents/Homeslider2';


const services = [
    {
        id: 1,
        icon: <FaNotesMedical className="text-blue-600 text-2xl group-hover:text-white transition" />,
        title: "General Health Check-Ups",
        desc: "Regular health check-ups help detect potential issues early, ensuring timely treatment, better.",
    },
    {
        id: 2,
        icon: <FaPrayingHands className="text-blue-600 text-2xl group-hover:text-white transition" />,
        title: (
            <>
                Stress & Lifestyle <br /> Counseling
            </>
        ),
        desc: "Personalized counseling to manage stress, improve sleep, build healthy habits, and create a balanced lifestyle.",
        tall: true, // 👈 flag for middle card
    },
    {
        id: 3,
        icon: <FaUserMd className="text-blue-600 text-2xl group-hover:text-white transition" />,
        title: "Referral to Specialists",
        desc: "Accurate assessments with timely referrals to trusted medical specialists, ensuring you receive expert care.",
    },
];
function Hero() {
    return (
        <>
            <div className="bg-[#041C33] h-[100vh] relative overflow-hidden">

                <div>
                    <Topnav />
                    <Navbar />
                </div>
                {/* Hero Slider (kept same) */}
                <div className="absolute z-30 left-[1100px] top-18 max-sm:abolute max-sm:top-[500px] max-sm:left-0 max-sm:right-0 max-sm:opacity-0">
                    <Heroslider />
                </div>

                {/* Decorative Circle */}
                <div className="w-42 max-sm:opacity-0 h-50 absolute top-8 rotate-20 bg-[#05264B] [mask-image:url('/Imgs/circle-1.png')] [mask-repeat:no-repeat] [mask-size:contain] [mask-position:center]" />

                {/* Main Flex Container */}
                <div className="flex flex-col-reverse max-sm:flex-col relative">
                    {/* Text Section */}
                    <div className="p-8 ml-20 relative top-10 max-sm:ml-0 max-sm:text-center">
                        <span className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-green-100 text-green-700 text-sm font-semibold">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-green-600" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 
            2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 
            4.5 2.09C13.09 3.81 14.76 3 
            16.5 3 19.58 3 22 5.42 22 
            8.5c0 3.78-3.4 6.86-8.55 
            11.54L12 21.35z" />
                            </svg>
                            HI I AM
                        </span>

                        <h1 className="mt-4 text-6xl text-white font-bold leading-tight max-sm:text-3xl">
                            Meet Dr. Tushar Raja <br /> — Your Trusted <br /> Healthcare Partner
                        </h1>

                        <p className="mt-4 text-gray-400 max-w-xl text-[14px] font-semibold max-sm:max-w-full max-sm:px-4">
                            Dr. Tushar is a highly experienced and compassionate
                            <span>[Specialization, e.g., General Physician / Cardiologist / Dermatologist]</span>
                            dedicated.
                        </p>

                        <div className="mt-6 flex flex-wrap gap-4 max-sm:justify-center">
                            <a
                                href="#"
                                className="group px-6 flex py-3 bg-blue-600 text-white text-sm font-semibold rounded-md shadow hover:bg-[#DBE9A1] hover:text-black transition"
                            >
                                BOOK APPOINTMENT
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                                    className="w-6 h-6 text-white group-hover:text-black">
                                    <path
                                        fill="none" stroke="currentColor" strokeLinecap="round"
                                        strokeLinejoin="round" strokeWidth="1.5"
                                        d="M17 7L6 18m5-11.868s5.634-.475 
              6.488.38c.855.854.38 6.488.38 6.488" />
                                </svg>
                            </a>

                            <a
                                href="#"
                                className="group px-6 py-3 border border-gray-400 text-white text-sm font-semibold rounded-md hover:bg-gray-100 hover:text-[black] flex transition"
                            >
                                VIEW SCHEDULE
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                                    className="w-6 h-6 text-white group-hover:text-[black]">
                                    <path
                                        fill="none" stroke="currentColor" strokeLinecap="round"
                                        strokeLinejoin="round" strokeWidth="1.5"
                                        d="M17 7L6 18m5-11.868s5.634-.475 
              6.488.38c.855.854.38 6.488.38 6.488" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Doctor Image Section */}
                    <div className="relative flex justify-center mt-1 ml-96 max-sm:ml-0 max-sm:mt-8">
                        <img
                            src="/Imgs/1.png"
                            className="w-[37.99%] absolute z-22 -bottom-[600px] max-sm:opacity-0 "
                            alt="doctor"
                        />

                        {/* Plus Icon */}
                        <img
                            src="/Imgs/plus-icon.png"
                            alt="plus"
                            className="w-[28%] absolute top-40 z-[20] ml-10 animate-softPump max-sm:opacity-0"
                        />
                    </div>
                </div>

                {/* Decorative Bottom Images */}
                <div>
                    <div className="w-54 h-64 bg-[#05264B] [mask-image:url('/Imgs/beats-waves.png')] [mask-repeat:no-repeat] [mask-size:contain] [mask-position:center] h-[280px] w-[850px] absolute bottom-20 left-[660px] max-sm:static max-sm:w-[90%] max-sm:h-[120px] max-sm:mx-auto max-sm:mt-8" />
                    <div className="w-54 h-64 bg-[#05264B] [mask-image:url('/Imgs/hero-dots.png')] [mask-repeat:no-repeat] [mask-size:contain] [mask-position:center] h-[100px] w-[120px] absolute bottom-4 left-[1380px] max-sm:static max-sm:w-[60px] max-sm:h-[60px] max-sm:mx-auto max-sm:mt-4" />
                </div>
            </div>


            <div className="flex flex-wrap justify-center items-center gap-20 py-10 mb-20 mt-10 max-sm:flex-col max-sm:gap-10 max-sm:px-4">

                {/* Background image */}
                <img
                    src="/Imgs/about_p1.png"
                    className="absolute w-70 right-8 -bottom-[590px]  max-sm:opacity-0"
                    alt=""
                />

                {/* Schedule Card */}
                <div className="w-[331px] bg-gradient-to-r from-[#07203C] to-[#1C3776] mb-4 rounded-xl flex flex-col items center relative top-10 left-10 max-sm:static max-sm:w-[280px]">
                    <div className="w-32 h-42 absolute bg-[#0D2F61] [mask-image:url('/Imgs/circle-1.png')] [mask-repeat:no-repeat] [mask-size:contain] [mask-position:center] max-sm:hidden"></div>

                    <h1 className="text-[18px] text-white font-semibold text-center relative mt-8">
                        TimeForMeet
                    </h1>
                    <hr className="text-gray-500 opacity-25 w-[80%] px-8 ml-8 mt-3 " />
                    <h1 className="text-[18px] text-white font-semibold text-center relative mt-8">
                        Monday - Friday
                    </h1>
                    <p className="text-[14px] text-gray-500 text-center border-b-2 border-dotted pb-4 w-[80%] ml-8">
                        9:00 PM - 06:00 PM
                    </p>
                    <h1 className="text-[18px] text-white font-semibold text-center mt-8">
                        Satday - Sunday
                    </h1>
                    <p className="text-[14px] text-gray-500 text-center mb-5">
                        9:00 PM - 06:00 PM{" "}
                    </p>

                    <div className=" bg-blue-500 flex flex-col text-center justify-center items-center rounded-bl-xl rounded-br-xl py-3">
                        <h1 className="text-[18px] text-white font-semibold text-center ">
                            For Emergency Care
                        </h1>
                        <p className="text-[14px] text-gray-300 text-center pb-8 ">
                            +208-6666-0112
                        </p>
                    </div>
                </div>

                {/* About Me Section */}
                <div className="flex flex-col max-sm:text-center max-sm:items-center">
                    <h1 className="flex items-center gap-2 text-blue-500 uppercase font-semibold ml-2 border-2 border-blue-500 w-36 px-3 rounded-full py-1 max-sm:mx-auto">
                        <FaHeart className="text-blue-500" />
                        About Me
                    </h1>

                    <h1 className="text-4xl mb-6 ml-2 font-bold max-sm:text-2xl max-sm:ml-0">
                        My Journey in Medicine
                    </h1>

                    <p className="text-[13.5px] text-gray-500 ml-3 max-sm:ml-0 max-sm:text-sm">
                        I'm Dr. Tushar Raja a [Specialization, e.g., Internal Medicine
                        Specialist] with a passion for providing holistic,
                        <br className="max-sm:hidden" /> evidence-based medical care. With over
                        12 years of experience, I’ve had the privilege of treating thousands{" "}
                        <br className="max-sm:hidden" /> of patients with empathy, accuracy, and
                        dedication. <br className="max-sm:hidden" />
                        <br className="max-sm:hidden" /> I strongly believe that medicine is not
                        just about treating diseases, but about understanding people,{" "}
                        <br className="max-sm:hidden" /> building trust, and guiding them toward
                        long-term wellness.
                    </p>

                    <div className="flex mt-8 max-sm:justify-center">
                        <div>
                            <div className="flex py-1 px-3 max-sm:justify-center">
                                <div className="w-5 h-5 bg-blue-500 rounded-full flex justify-center items-center mt-1">
                                    <img
                                        src="/Icons/icons8-greater-than-30.png"
                                        className="w-2 h-2"
                                        alt=""
                                    />
                                </div>
                                <p className="mb-2 px-3 font-semibold">
                                    Doctor's Motto or Belief:{" "}
                                    <span className="font-normal text-sm">
                                        Healing begins with listening.
                                    </span>
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex relative max-sm:flex-col max-sm:items-center max-sm:gap-4">
                        <div className="relative right-16 top-5 max-sm:static">
                            <button className="group bg-blue-500 text-white mx-20 px-[15px] gap-2 py-3 rounded-[4px] hover:bg-[#DBE9A1] hover:text-[black] transition flex">
                                Send Message
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    className=" w-6 h-6 text-white group-hover:text-[black] "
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
                                Video Call
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    className=" w-6 h-6 text-black group-hover:text-[white] "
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


            <div>
                <section className="bg-[#F2F2F2] py-16 ">
                    <img src="/Imgs/service-vector_1.png" className="w-50 absolute max-sm:opacity-0  bg-gray-300 [mask-image:url('/Imgs/service-vector_1.png')] [mask-repeat:no-repeat] [mask-size:contain] [mask-position:center] " alt="" />
                    <img src="/Imgs/service-vector_2.png" className="w-50 absolute  right-0  max-sm:opacity-0   bg-gray-300 [mask-image:url('/Imgs/service-vector_2.png')] [mask-repeat:no-repeat] [mask-size:contain] [mask-position:center]" alt="" />
                    {/* Heading */}
                    <div className="text-center mb-10">
                        <span className="px-4 py-1 bg-white text-blue-600 border border-blue-400 rounded-full text-sm font-medium flex items-center justify-center gap-2 w-fit mx-auto">
                            <FaHeart className="text-blue-600" />
                            Services I Provide
                            <FaHeart className="text-blue-600" />
                        </span>
                        <h2 className="text-4xl font-bold mt-4">Medical Services I Provide</h2>
                    </div>

                    {/* Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
                        {services.map((service, index) => (
                            <div
                                key={service.id}
                                className={`group bg-white p-8 rounded-2xl shadow border border-transparent hover:border-blue-500 transition 
                                 ${service.tall ? "md:h-[320px]" : "md:h-[300px]"} flex flex-col`}
                            >
                                {/* Icon */}
                                <div className="w-14 h-14 flex items-center justify-center bg-gray-100 rounded-md mb-6 group-hover:bg-blue-500 transition">
                                    {service.icon}
                                </div>

                                {/* Title */}
                                <h3 className="text-lg font-bold mb-2">{service.title}</h3>

                                {/* Description */}
                                <p className="text-gray-600 text-sm mb-3">{service.desc}</p>

                                {/* Read More */}
                                <a
                                    href="#"
                                    className="text-sm font-semibold text-gray-800 group-hover:text-blue-500 flex items-center gap-2 transition relative top-4"
                                >
                                    READ MORE
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        className="w-5 h-5 text-black group-hover:text-blue-500 transition"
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
                                </a>
                            </div>

                        ))}
                    </div>
                </section>
            </div>

            <div className='bg-[#0D263C] py-10 flex flex-col justify-center items-center '>

                <div className='w-[70%] flex justify-between items-center max-sm:flex max-sm:flex-col max-sm:text-center '>
                    <div className=" mb-8 text-white">
                        <div className="inline-flex gap-2 px-4 py-2 border border-[#DBE9A1] rounded-full text-[#DBE9A1] font-semibold text-sm">
                            <FaHeart className="text-[#DBE9A1] mt-1 w-4 h-4 max-sm:text-2xl " />
                            Do You Need mergency Care
                        </div>
                        <h2 className="mt-4 text-3xl md:text-4xl font-bold ">
                            Do You Have Health Problems
                        </h2>
                    </div>

                    <div>
                        <button className="group bg-blue-500  max-sm:mb-8 text-white mx-20 px-[15px] gap-2 py-3 rounded-[4px] hover:bg-[#DBE9A1] hover:text-black transition flex">
                            I Need Help
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                className="w-6 h-6 text-white group-hover:text-black"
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

                <div className='border-b-1 border-[#636363] w-[71%]' ></div>
                <Homeslider2 />
            </div>

            <div>
                <Homecomp />
            </div>

            <div className="bg-gray-100 py-3">
                <div className="ml-50 mt-18 max-sm:ml-4 max-sm:mt-8">
                    <div className="inline-flex items-center gap-2 px-4 py-1 border border-blue-500 rounded-full text-blue-600 font-semibold text-sm max-sm:text-xs max-sm:px-3">
                        <FaHeart className="text-blue-500" />
                        Client's Testimonials
                    </div>
                    <h2 className="mt-2 text-4xl md:text-4xl font-bold text-gray-900 max-sm:text-2xl max-sm:mt-4">
                        Clients Feedbacks
                    </h2>
                </div>
                <Homeslider1 />
            </div>


            <div className='flex justify-center items-center flex-wrap gap-30 pt-30 bg-[#041C33] text-white max-sm:flex-col max-sm:gap-10 max-sm:px-4'>
                {/* Left Content */}
                <div className='flex flex-col mb-20 max-sm:mb-10 max-sm:w-full'>
                    <h1 className='flex items-center gap-2 text-blue-500 uppercase font-semibold ml-2'>
                        <FaHeart className="text-blue-500" />Your Health, Your Convenience
                    </h1>

                    <h1 className='text-4xl mb-6 ml-2 font-bold max-sm:text-2xl max-sm:leading-snug'>
                        Consult Your Doctor Online <br /> — Anytime, Anywhere
                    </h1>

                    <p className='text-[13.5px] text-gray-500 ml-3 max-sm:text-sm'>
                        Say goodbye to long queues and unnecessary travel. With our secure video consultation <br /> service, you can now talk to experienced doctors from the comfort of your home..
                    </p>

                    {/* Bullet Points */}
                    <div className='flex mt-8 max-sm:flex-col'>
                        <div>
                            <div className='flex py-1 px-3'>
                                <div className='w-5 h-5 bg-blue-500 rounded-full flex justify-center items-center mt-1'>
                                    <img src="/Icons/icons8-greater-than-30.png" className='w-2 h-2' alt="" />
                                </div>
                                <p className='mb-2 px-3 font-semibold'>Speak with certified specialists in real time</p>
                            </div>

                            <div className='flex py-1 px-3'>
                                <div className='w-5 h-5 bg-blue-500 rounded-full flex justify-center items-center mt-1'>
                                    <img src="/Icons/icons8-greater-than-30.png" className='w-2 h-2' alt="" />
                                </div>
                                <p className='mb-2 px-3 font-semibold'>Easy appointment booking via mobile or web</p>
                            </div>

                            <div className='flex py-1 px-3'>
                                <div className='w-5 h-5 bg-blue-500 rounded-full flex justify-center items-center mt-1'>
                                    <img src="/Icons/icons8-greater-than-30.png" className='w-2 h-2' alt="" />
                                </div>
                                <p className='mb-2 px-3 font-semibold'>Private, secure, and confidential video calls</p>
                            </div>

                            <div className='flex py-1 px-3'>
                                <div className='w-5 h-5 bg-blue-500 rounded-full flex justify-center items-center mt-1'>
                                    <img src="/Icons/icons8-greater-than-30.png" className='w-2 h-2' alt="" />
                                </div>
                                <p className='mb-2 px-3 font-semibold'>Available 7 days a week, including evenings</p>
                            </div>
                        </div>
                    </div>

                    {/* Button */}
                    <div>
                        <div className='flex realtive'>
                            <div className='relative right-16 top-5 max-sm:right-0 max-sm:top-0 max-sm:mt-6'>
                                <button className="group bg-blue-500 text-white mx-20 px-[15px] gap-2 py-3 rounded-[4px] hover:bg-[#DBE9A1] hover:text-[black] transition flex max-sm:mx-0">
                                    Book A Video Call
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        className=" w-6 h-6 text-white group-hover:text-[black] "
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

                {/* Right Images */}
                <div className='flex max-sm:items-center'>
                    <img
                        src="https://meditics.temptics.com/assets/img/video-call-1.png"
                        className='w-[335px] h-[500px] relative z-10 left-22 max-sm:left-20 max-sm:w-[250px] max-sm:h-auto'
                        alt=""
                    />
                    <img
                        src="https://meditics.temptics.com/assets/img/video-call-2.png"
                        className='h-[450px] object-cover mt-12 max-sm:mt-6 max-sm:w-[220px] max-sm:h-auto'
                        alt=""
                    />
                </div>
            </div>


            <div>
                <Homeblogs />
            </div>

            <div>
                <Homecontact />
            </div>

            <div>
                <Homefooter />
            </div>

        </>
    )
}

export default Hero