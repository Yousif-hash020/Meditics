import React, { useState } from "react";

function AppointmentForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    doctor: "",
    treatment: "",
    terms: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    
    if (!formData.terms) {
      alert("Please accept the terms and conditions");
      return;
    }
    console.log("Form Submitted ✅", formData);
    alert("Appointment submitted successfully!");

  };

  return (
    <div className="max-w-4xl mx-auto bg-gray-100 p-10 rounded-2xl shadow-lg">
      <h2 className="text-2xl font-bold text-center mb-8">
        Apply For Appointment
      </h2>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Name */}
        <div>
          <label className="block text-sm font-medium mb-1">Your Name</label>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-3 outline-none bg-white rounded-lg"
            required
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium mb-1">Your Email</label>
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 outline-none bg-white rounded-lg"
            required
          />
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm font-medium mb-1">Your Phone</label>
          <input
            type="tel"
            name="phone"
            placeholder="Your Number"
            value={formData.phone}
            onChange={handleChange}
            className="w-full p-3 outline-none bg-white rounded-lg"
            required
          />
        </div>

        {/* Date */}
        <div>
          <label className="block text-sm font-medium mb-1">Select Date</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="w-full p-3  outline-none bg-white rounded-lg"
            required
          />
        </div>

        {/* Doctor */}
        <div>
          <label className="block text-sm font-medium mb-1">Select Doctor</label>
          <select
            name="doctor"
            value={formData.doctor}
            onChange={handleChange}
            className="w-full p-3 outline-none bg-white rounded-lg"
            required
          >
            <option value="">Select Doctor</option>
            <option value="Dr. Sohel Islam">Dr. Sohel Islam</option>
            <option value="Dr. Tanvir Alam">Dr. Tanvir Alam</option>
            <option value="Dr. Nafisa Rahman">Dr. Nafisa Rahman</option>
          </select>
        </div>

        {/* Treatment */}
        <div>
          <label className="block text-sm font-medium mb-1">Select Treatment</label>
          <select
            name="treatment"
            value={formData.treatment}
            onChange={handleChange}
            className="w-full p-3 outline-none bg-white rounded-lg"
            required
          >
            <option value="">Select Treatment</option>
            <option value="Pathology">Pathology</option>
            <option value="Family Medicine">Family Medicine</option>
            <option value="Diabetology">Diabetology</option>
          </select>
        </div>

        {/* Terms */}
        <div className="col-span-2 flex items-center gap-2">
          <input
            type="checkbox"
            name="terms"
            checked={formData.terms}
            onChange={handleChange}
          />
          <label className="text-sm">I agree terms and conditions</label>
        </div>

        {/* Button */}
        <div className="col-span-2">
          <button
            type="submit"
            className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg shadow hover:bg-blue-700 transition"
          >
            Appointment Now
          </button>
        </div>
      </form>
    </div>
  );
}

export default AppointmentForm;
