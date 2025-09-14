import React from 'react'
import Pagehero from './pagecomponents/Pagehero'
import Pagefooter from './pagecomponents/Pagefooter'


function Blogs() {
  return (

    <>
      <Pagehero />

      <div className='flex flex-wrap justify-center items-center mt-10 '>

        <div className='flex flex-col '>

          <div className=' m-8'>
            <img src="/Imgs/blog-wide-1.jpg" alt="" className='w-[650px] h-[300] rounded-lg' />

            <div className="flex justify-start gap-6 mt-4 mb-4 max-sm:flex-col max-sm:items-start max-sm:gap-3">
              <p className="bg-blue-500 text-white flex justify-center items-center gap-2 py-1 px-2 rounded-[20px]  max-sm:justify-start">
                <img src="/Icons/icons8-email-64.png" alt="" className="w-5 h-5" />
                By Admin
              </p>

              <p className="flex justify-center items-center gap-2 py-1 px-2  max-sm:justify-start">
                <img src="/Icons/icons8-time-span-50.png" className="w-5 h-5" alt="" />
                04 Min Read
              </p>

              <p className="flex justify-center items-center gap-2 py-1 px-2 max-sm:justify-start">
                <img src="/Icons/icons8-email-64 (2).png" className="w-5 h-5" alt="" />
                0 Comments
              </p>
            </div>


            <h1 className='text-3xl font-bold '> The Role of Physical Therapy in Recovery</h1>
            <p className='text-[13.5px] text-gray-500 mt-2 '>Ride the iconic Route 66, conquer the Himalayas, explore Australia's Great Ocean Road, <br />cruise Italy's Amalfi Coast,
              and experience the thrill of Patagonia's open roads!</p>

            <button className='text-blue-500 w-[140px] mt-4 flex justify-center items-center outline outline-2 outline-blue-500 px-4 py-2 rounded'>Readmore
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className=" w-4 h-4 text-blue-500 group-hover:text-[#DBE9A1] "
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

          <div className=' m-8'>
            <img src="/Imgs/blog-wide-2.jpg" alt="" className='w-[650px] h-[300] rounded-lg' />

            <div className="flex justify-start gap-6 mt-4 mb-4 max-sm:flex-col max-sm:items-start max-sm:gap-3">
              <p className="bg-blue-500 text-white flex justify-center items-center gap-2 py-1 px-2 rounded-[20px]  max-sm:justify-start">
                <img src="/Icons/icons8-email-64.png" alt="" className="w-5 h-5" />
                By Admin
              </p>

              <p className="flex justify-center items-center gap-2 py-1 px-2  max-sm:justify-start">
                <img src="/Icons/icons8-time-span-50.png" className="w-5 h-5" alt="" />
                04 Min Read
              </p>

              <p className="flex justify-center items-center gap-2 py-1 px-2 max-sm:justify-start">
                <img src="/Icons/icons8-email-64 (2).png" className="w-5 h-5" alt="" />
                0 Comments
              </p>
            </div>
            <h1 className='text-3xl font-bold '> The Power of Volunteers in Patient Recovery</h1>
            <p className='text-[13.5px] text-gray-500 mt-2'>When to Use Lorem Ipsum generally, lorem ipsum is best suited to keeping template  foe looking  <br />bare or minimizing, the distractions of the draft copy.Second, use lorem ipsum if you think placeholder <br />text will distracting. in <br /> voluptate velit esse. Cursus libero viverra.!</p>

            <button className='text-blue-500 w-[140px] mt-4 flex justify-center items-center outline outline-2 outline-blue-500 px-4 py-2 rounded'>Readmore
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className=" w-4 h-4 text-blue-500 group-hover:text-[#DBE9A1] "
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

          <div className='m-8 '>
            <img src="/Imgs/blog-wide-3.jpg" alt="" className='w-[650px] h-[300] rounded-lg' />

            <div className="flex justify-start gap-6 mt-4 mb-4 max-sm:flex-col max-sm:items-start max-sm:gap-3">
              <p className="bg-blue-500 text-white flex justify-center items-center gap-2 py-1 px-2 rounded-[20px]  max-sm:justify-start">
                <img src="/Icons/icons8-email-64.png" alt="" className="w-5 h-5" />
                By Admin
              </p>

              <p className="flex justify-center items-center gap-2 py-1 px-2  max-sm:justify-start">
                <img src="/Icons/icons8-time-span-50.png" className="w-5 h-5" alt="" />
                04 Min Read
              </p>

              <p className="flex justify-center items-center gap-2 py-1 px-2 max-sm:justify-start">
                <img src="/Icons/icons8-email-64 (2).png" className="w-5 h-5" alt="" />
                0 Comments
              </p>
            </div>

            <h1 className='text-3xl font-bold '> Meet the Team Interviews with Our Medical </h1>
            <p className='text-[13.5px] text-gray-500 mt-2'> When to Use Lorem Ipsum generally, lorem ipsum is best suited to keeping template  foe looking  <br />bare or minimizing, the distractions of the draft copy.Second, use lorem ipsum if you think placeholder <br />text will distracting. in <br /> voluptate velit esse. Cursus libero viverra.!.</p>

            <button className='text-blue-500 w-[140px] mt-4 flex justify-center items-center outline outline-2 outline-blue-500 px-4 py-2 rounded'>Readmore
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className=" w-4 h-4 text-blue-500 group-hover:text-[#DBE9A1] "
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

      <div className="mb-52 max-sm:mb-10">

  {/* Search Box */}
  <div className="h-[102px] w-[331px] rounded-lg bg-[#F2F2F2] mb-4 flex justify-center items-center max-sm:w-full">
    <input
      type="search"
      placeholder="Search"
      className="bg-white py-3 px-12 rounded-[30px] ml-5 outline-blue-500 transition duration-300 max-sm:w-[70%]"
    />
    <div className="w-9 h-9 bg-blue-500 rounded-full flex justify-center items-center relative -left-14">
      <img src="/Icons/icons8-search-50.png" className="w-5 h-5" alt="" />
    </div>
  </div>

  {/* Categories */}
  <div className="h-[340px] w-[331px] rounded-lg bg-[#F2F2F2] mb-4 flex flex-col max-sm:w-full">
    <h1 className="text-2xl font-semibold px-4">Categories</h1>

    <div className="flex justify-between text-[14px] ml-6 mr-6 py-2 rounded-md transition-all duration-300 ease-in-out 
       hover:px-6 hover:bg-blue-500 hover:text-white mt-6">
      <p>Health & Wellness</p>
      <p>(08)</p>
    </div>

    <div className="flex justify-between mt-2 text-[14px] ml-6 mr-6  py-2 rounded-md transition-all duration-300 ease-in-out 
       hover:px-6 hover:bg-blue-500 hover:text-white">
      <p>Preventive Care </p>
      <p>(11)</p>
    </div>

    <div className="flex justify-between mt-2 text-[14px] ml-6 mr-6 py-2 rounded-md transition-all duration-300 ease-in-out 
       hover:px-6 hover:bg-blue-500 hover:text-white">
      <p> Nutrition & Lifestyle </p>
      <p>(18)</p>
    </div>

    <div className="flex justify-between mt-2 text-[14px] ml-6 mr-6 py-2 rounded-md transition-all duration-300 ease-in-out 
       hover:px-6 hover:bg-blue-500 hover:text-white">
      <p>Senior & Geriatric Care</p>
      <p>(11)</p>
    </div>

    <div className="flex justify-between mt-2 text-[14px] ml-6 mr-6 py-2 rounded-md transition-all duration-300 ease-in-out 
       hover:px-6 hover:bg-blue-500 hover:text-white">
      <p>Medical Education & Tip</p>
      <p>(07)</p>
    </div>

    <div className="flex justify-between mt-2 text-[14px]  ml-6 mr-6 py-2 rounded-md transition-all duration-300 ease-in-out 
       hover:px-6 hover:bg-blue-500 hover:text-white">
      <p>Surgery & Recovery</p>
      <p>(07)</p>
    </div>
  </div>

  {/* Recent Posts */}
  <div className="h-[720px] w-[331px] rounded-lg bg-[#F2F2F2] mb-4 max-sm:w-full">
    <div>
      <h1 className="text-2xl font-bold ml-2 px-8 pt-10">Recent Posts</h1>

      <div>
        <img src="/Imgs/blog-post-1.jpg" className="w-[300px] px-4 ml-4 h-[115px] object-cover rounded-lg mt-8 max-sm:w-[90%]" alt="" />
        <p className="flex justify-start ml-8 mt-2 items-center gap-4">
          <img src="/Icons/icons8-calender-64.png" alt="" className="w-4 h-4" />May 12,2025
        </p>
        <p className="ml-8 mt-2 text-[15px] font-semibold">A Day in the Life of a Hospital Nurse</p>
      </div>
    </div>

    <div>
      <img src="/Imgs/blog-post-2.jpg" className="w-[300px] px-4 ml-4 h-[115px] object-cover rounded-lg mt-8 max-sm:w-[90%]" alt="" />
      <p className="flex justify-start ml-8 mt-2 items-center gap-4">
        <img src="/Icons/icons8-calender-64.png" alt="" className="w-4 h-4" />May 12,2025
      </p>
      <p className="ml-8 mt-2 text-[15px] font-semibold">Choosing the Right Doctor for Your Needs</p>
    </div>

    <div>
      <img src="/Imgs/blog-post-3.jpg" className="w-[300px] px-4 ml-4 h-[115px] object-cover rounded-lg mt-8 max-sm:w-[90%]" alt="" />
      <p className="flex justify-start ml-8 mt-2 items-center gap-4">
        <img src="/Icons/icons8-calender-64.png" alt="" className="w-4 h-4" />May 12,2025
      </p>
      <p className="ml-8 mt-2 text-[15px] font-semibold">Why Annual Health Screenings Are Essential</p>
    </div>
  </div>

  {/* Contact Box */}
  <div className="w-[331px] bg-gradient-to-r from-[#071F37] to-[#253F7D] mb-4 rounded-lg flex flex-col items-center max-sm:w-full">
    <h1 className="text-[22px] text-white font-semibold text-center mt-8">Have Additional Questions?</h1>
    <hr className="text-gray-800 w-[80%] px-8 ml-8 mt-3" />

    <p className="text[13.4px] px-6 mt-4 text-white">3rd Avenue, 83 Manhattan, London, UK</p>
    <h1 className="text-white px-8 text-[19px] py-3 hover:text-blue-500"> +1890 123 456</h1>
    <h1 className="text-[14px] px-8  text-white mb-8 hover:text-blue-500">Support@wxample.com</h1>

    <div className="relative right-14">
      <button className="group bg-[#DBE9A1] text-black mx-20 px-[15px] gap-2 py-3 rounded-[4px] hover:bg-[#041C33] hover:text-[#DBE9A1] transition flex mb-8">
        Contact Us
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          className=" w-6 h-6 text-black group-hover:text-[#DBE9A1]"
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

      <div className='bg-transparent mb-60'>

      </div>

      <Pagefooter />
    </>

  )
}

export default Blogs