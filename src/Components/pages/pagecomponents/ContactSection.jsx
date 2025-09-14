import React from "react";

export default function ContactSection() {
  return (
    <div className="w-full bg-white py-10 md:px-20">
      <div className="grid grid-cols-1 md:grid-cols-2 items-stretch w-full rounded-lg">

        {/* LEFT: Map */}
        <div className="ml-32 w-[552px] h-[583px] overflow-hidden rounded-tl-xl rounded-bl-xl 
                        max-sm:ml-0 max-sm:w-full max-sm:h-[300px] max-sm:rounded-t-xl max-sm:rounded-b-none">
          <iframe
            title="Google Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6893137.900313402!2d74.35211140000003!3d32.478308500000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m3!3e6!4m0!4m0!5e0!3m2!1sen!2s!4v1757635568192!5m2!1sen!2s"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

        {/* RIGHT: Contact Form */}
        <div className="bg-[#021d3a] text-white w-[540px] h-[583px] p-10 flex flex-col justify-center rounded-tr-xl rounded-br-xl
                        max-sm:w-full max-sm:h-auto max-sm:rounded-b-xl max-sm:rounded-t-none">
          <h2 className="text-4xl font-semibold mb-6 max-sm:text-2xl">Lets talk...</h2>

          <form className="space-y-4">
            {/* Name + Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-1">Your Name *</label>
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full px-3 py-2 rounded-md text-black bg-white"
                />
              </div>
              <div>
                <label className="block text-sm mb-1">Your Email *</label>
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full px-3 py-2 rounded-md text-black bg-white"
                />
              </div>
            </div>

            {/* Subject */}
            <div>
              <label className="block text-sm mb-1">Subject</label>
              <input
                type="text"
                placeholder="Subject"
                className="w-full px-3 py-2 rounded-md text-black bg-white"
              />
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm mb-1">Message</label>
              <textarea
                placeholder="Messages"
                className="w-full px-3 py-2 rounded-md text-black bg-white"
                rows="5"
              ></textarea>
            </div>

            {/* Button */}
            <button
              type="submit"
              className="group w-full bg-blue-600 hover:bg-[#DBE9A1] hover:text-black text-white font-semibold py-3 px-6 rounded-md transition flex justify-center items-center gap-2 transition duration-300"
            >
              Submit Now
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="w-7 h-7 text-white group-hover:text-black"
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
          </form>
        </div>
      </div>
    </div>
  );
}
