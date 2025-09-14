import React, { useState } from "react";
import { FaHeart } from "react-icons/fa";

function Homecontact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    doctor: "",
    treatment: "",
    agree: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <section className="py-12 px-6 md:px-12 bg-gray-100 ">
      {/* Section Header */}
      <div className="mb-6 ml-30 max-sm:text-center max-sm:ml-0 ">

        <div className="inline-flex items-center gap-2 px-4 py-1 border border-blue-500 rounded-full text-blue-600 font-semibold text-sm">
          <FaHeart className="text-blue-500" />
          Appointment
        </div>
        <h2 className="mt-4 text-4xl mx-sm:text-2xl font-bold  ">
          Apply for Appointment
        </h2>
      </div>

      {/* Content Grid */}
      <div className="flex justify-center items-center flex-wrap gap-20 ">
        {/* Google Map */}
        <div className="w-[500px] h-[300px] rounded-lg overflow-hidden shadow relative ">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18..."
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>

        {/* Appointment Form */}
        <form
          onSubmit={handleSubmit}
          className=" rounded-xl  p-6 space-y-4"
        >
          <div className="flex justify-center items-center gap-4 ">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              className="outline-none bg-white rounded-lg px-4 py-4 w-full focus:outline-blue-500"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              className="outline-none bg-white rounded-lg px-4 py-4 w-full focus:outline-blue-500"
              required
            />
          </div>

          <div className="flex justify-center items-center gap-4 ">
            <input
              type="tel"
              name="phone"
              placeholder="Your Number"
              value={formData.phone}
              onChange={handleChange}
              className=" outline-none bg-white rounded-lg px-4 py-4 w-full focus:outline-blue-500"
              required
            />
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className=" outline-none bg-white rounded-lg px-4 py-4 w-full focus:outline-blue-500"
              required
            />
          </div>

          <div className="flex justify-center items-center gap-4 ">
            <select
              name="doctor"
              value={formData.doctor}
              onChange={handleChange}
              className=" outline-none bg-white rounded-lg px-4 py-4 w-full focus:outline-blue-500"
              required
            >
              <option value="">Select Doctor</option>
              <option value="Dr. Smith">Dr. Smith</option>
              <option value="Dr. Lee">Dr. Lee</option>
              <option value="Dr. Brown">Dr. Brown</option>
            </select>
            <select
              name="treatment"
              value={formData.treatment}
              onChange={handleChange}
              className=" outline-none bg-white rounded-lg px-4 py-4 w-full focus:outline-blue-500"
              required
            >
              <option value="">Select Treatment</option>
              <option value="General Checkup">General Checkup</option>
              <option value="Dental">Dental</option>
              <option value="Cardiology">Cardiology</option>
            </select>
          </div>

          <div className="flex  items-center gap-2">
            <input
              type="checkbox"
              name="agree"
              checked={formData.agree}
              onChange={handleChange}
              className="w-4 h-4"
              required
            />
            <label className="text-sm text-gray-600">
              I agree terms and conditions
            </label>
          </div>

          <button
            type="submit"
            className=" bg-blue-600 text-white font-medium py-3 px-4 rounded-lg hover:bg-blue-700 transition"
          >
            Appointment Now →
          </button>
        </form>
      </div>
    </section>
  );
}

export default Homecontact;
