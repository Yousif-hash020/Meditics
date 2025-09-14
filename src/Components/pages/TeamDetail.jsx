import React from "react";
import { useParams } from "react-router-dom";
import { Mail, Phone, MapPin, Briefcase } from "lucide-react";
import AppointmentForm from "./pagecomponents/AppointmentForm";
import Pagefooter from "./pagecomponents/Pagefooter";
import Pagehero from "./pagecomponents/Pagehero";

// Dummy Data
// Dummy Data
const doctors = [
  {
    id: "1",
    name: "Dr. Sohel Islam",
    specialization: "Chief Pathologist",
    email: "sohel@example.com",
    phone: "+208-1111-2222",
    address: "123 Main Street, City",
    experience: "10+ years",
    img: "https://meditics.temptics.com/assets/img/team-details-img.jpg",
    bio: (
      <>
        Our doctors are more than just healthcare professionals <br /> — they’re
        compassionate caregivers, committed to <br /> providing personalized,
        expert medical care. With years of <br />
        experience and deep knowledge in their respective fields, <br /> our
        doctors ensure that patients receive
      </>
    ),
    intro: (
      <>
        One of the most significant individuals in our society is the doctor.
        They can save lives. When someone is having trouble, they are the first
        to offer <br /> assistance. Many parents hope that their kids will grow
        up to be doctors. The people who know the most about all illnesses are
        doctors. Sample <br /> paragraphs about doctors and their value to
        society may be found in this article. Before you write a paragraph on
        doctors, have a look at them. In <br />
        society, doctors are regarded as the most significant and accountable
        individuals. When someone is experiencing health issues, they are the
        ones who <br /> provide assistance. The only people who truly understand
        all types of diseases, their symptoms, and their remedies are doctors.
        They tirelessly toil day <br /> and night for
      </>
    ),
    stats: [
      { label: "Surgery", value: "55%" },
      { label: "Medicine", value: "73%" },
      { label: "Healthcare", value: "90%" }
    ]
  },
  {
    id: "2",
    name: "Dr. Tanvir Alam",
    specialization: "Consultant Pathologist",
    email: "tanvir@example.com",
    phone: "+208-3333-4444",
    address: "456 Health Street, City",
    experience: "7 years",
    img: "https://meditics.temptics.com/assets/img/team-details-img.jpg",
    bio: (
      <>
        Our doctors are more than just healthcare professionals <br /> — they’re
        compassionate caregivers, committed to <br /> providing personalized,
        expert medical care. With years of <br />
        experience and deep knowledge in their respective fields, <br /> our
        doctors ensure that patients receive
      </>
    ),
    intro: (
      <>
        One of the most significant individuals in our society is the doctor.
        They can save lives. When someone is having trouble, they are the first
        to offer <br /> assistance. Many parents hope that their kids will grow
        up to be doctors. The people who know the most about all illnesses are
        doctors. Sample <br /> paragraphs about doctors and their value to
        society may be found in this article. Before you write a paragraph on
        doctors, have a look at them. In <br />
        society, doctors are regarded as the most significant and accountable
        individuals. When someone is experiencing health issues, they are the
        ones who <br /> provide assistance. The only people who truly understand
        all types of diseases, their symptoms, and their remedies are doctors.
        They tirelessly toil day <br /> and night for
      </>
    ),
    stats: [
      { label: "Surgery", value: "40%" },
      { label: "Medicine", value: "68%" },
      { label: "Healthcare", value: "80%" }
    ]
  },
  {
    id: "3",
    name: "Dr. Nafisa Rahman",
    specialization: "Family Physician",
    email: "nafisa@example.com",
    phone: "+208-5555-6666",
    address: "789 Clinic Road, City",
    experience: "5 years",
    img: "https://meditics.temptics.com/assets/img/team-details-img.jpg",
    bio: (
      <>
        Our doctors are more than just healthcare professionals <br /> — they’re
        compassionate caregivers, committed to <br /> providing personalized,
        expert medical care. With years of <br />
        experience and deep knowledge in their respective fields, <br /> our
        doctors ensure that patients receive
      </>
    ),
    intro: (
      <>
        One of the most significant individuals in our society is the doctor.
        They can save lives. When someone is having trouble, they are the first
        to offer <br /> assistance. Many parents hope that their kids will grow
        up to be doctors. The people who know the most about all illnesses are
        doctors. Sample <br /> paragraphs about doctors and their value to
        society may be found in this article. Before you write a paragraph on
        doctors, have a look at them. In <br />
        society, doctors are regarded as the most significant and accountable
        individuals. When someone is experiencing health issues, they are the
        ones who <br /> provide assistance. The only people who truly understand
        all types of diseases, their symptoms, and their remedies are doctors.
        They tirelessly toil day <br /> and night for
      </>
    ),
    stats: [
      { label: "Surgery", value: "30%" },
      { label: "Medicine", value: "75%" },
      { label: "Healthcare", value: "85%" }
    ]
  },
  {
    id: "4",
    name: "Dr. Tania Akter",
    specialization: "Physician",
    email: "tania@example.com",
    phone: "+208-7777-8888",
    address: "101 Health Avenue, City",
    experience: "8 years",
    img: "https://meditics.temptics.com/assets/img/team-details-img.jpg",
    bio: (
      <>
        Our doctors are more than just healthcare professionals <br /> — they’re
        compassionate caregivers, committed to <br /> providing personalized,
        expert medical care. With years of <br />
        experience and deep knowledge in their respective fields, <br /> our
        doctors ensure that patients receive
      </>
    ),
    intro: (
      <>
        One of the most significant individuals in our society is the doctor.
        They can save lives. When someone is having trouble, they are the first
        to offer <br /> assistance. Many parents hope that their kids will grow
        up to be doctors. The people who know the most about all illnesses are
        doctors. Sample <br /> paragraphs about doctors and their value to
        society may be found in this article. Before you write a paragraph on
        doctors, have a look at them. In <br />
        society, doctors are regarded as the most significant and accountable
        individuals. When someone is experiencing health issues, they are the
        ones who <br /> provide assistance. The only people who truly understand
        all types of diseases, their symptoms, and their remedies are doctors.
        They tirelessly toil day <br /> and night for
      </>
    ),
    stats: [
      { label: "Surgery", value: "45%" },
      { label: "Medicine", value: "70%" },
      { label: "Healthcare", value: "88%" }
    ]
  },
  {
    id: "5",
    name: "Dr. Sumiya Ahmed",
    specialization: "Women’s Health Specialist",
    email: "sumiya@example.com",
    phone: "+208-9999-1111",
    address: "202 Wellness Road, City",
    experience: "6 years",
    img: "https://meditics.temptics.com/assets/img/team-details-img.jpg",
    bio: (
      <>
        Our doctors are more than just healthcare professionals <br /> — they’re
        compassionate caregivers, committed to <br /> providing personalized,
        expert medical care. With years of <br />
        experience and deep knowledge in their respective fields, <br /> our
        doctors ensure that patients receive
      </>
    ),
    intro: (
      <>
        One of the most significant individuals in our society is the doctor.
        They can save lives. When someone is having trouble, they are the first
        to offer <br /> assistance. Many parents hope that their kids will grow
        up to be doctors. The people who know the most about all illnesses are
        doctors. Sample <br /> paragraphs about doctors and their value to
        society may be found in this article. Before you write a paragraph on
        doctors, have a look at them. In <br />
        society, doctors are regarded as the most significant and accountable
        individuals. When someone is experiencing health issues, they are the
        ones who <br /> provide assistance. The only people who truly understand
        all types of diseases, their symptoms, and their remedies are doctors.
        They tirelessly toil day <br /> and night for
      </>
    ),
    stats: [
      { label: "Surgery", value: "42%" },
      { label: "Medicine", value: "67%" },
      { label: "Healthcare", value: "81%" }
    ]
  },
  {
    id: "6",
    name: "Dr. Arif Hossain",
    specialization: "Online Consultation Expert",
    email: "arif@example.com",
    phone: "+208-2222-3333",
    address: "303 Digital Health Hub, City",
    experience: "4 years",
    img: "https://meditics.temptics.com/assets/img/team-details-img.jpg",
    bio: (
      <>
        Our doctors are more than just healthcare professionals <br /> — they’re
        compassionate caregivers, committed to <br /> providing personalized,
        expert medical care. With years of <br />
        experience and deep knowledge in their respective fields, <br /> our
        doctors ensure that patients receive
      </>
    ),
    intro: (
      <>
        One of the most significant individuals in our society is the doctor.
        They can save lives. When someone is having trouble, they are the first
        to offer <br /> assistance. Many parents hope that their kids will grow
        up to be doctors. The people who know the most about all illnesses are
        doctors. Sample <br /> paragraphs about doctors and their value to
        society may be found in this article. Before you write a paragraph on
        doctors, have a look at them. In <br />
        society, doctors are regarded as the most significant and accountable
        individuals. When someone is experiencing health issues, they are the
        ones who <br /> provide assistance. The only people who truly understand
        all types of diseases, their symptoms, and their remedies are doctors.
        They tirelessly toil day <br /> and night for
      </>
    ),
    stats: [
      { label: "Surgery", value: "28%" },
      { label: "Medicine", value: "62%" },
      { label: "Healthcare", value: "79%" }
    ]
  }
];


function TeamDetail() {
  const { id } = useParams();

  // ✅ Default to id=1 if no param or not found
  const doctor = doctors.find((doc) => doc.id === id) || doctors[0];

  return (
<>
<div>
  <Pagehero/>
</div>
    <div className="p-10">
      {/* Top Section */}
      <div className="flex flex-col md:flex-row gap-20 justify-center items-center bg-white p-8">
        {/* Doctor Image */}
        <div className="flex justify">
          <img
            src={doctor.img}
            alt={doctor.name}
            className="w-full max-w-sm rounded-2xl shadow-md"
          />
        </div>

        {/* Doctor Info */}
        <div className="flex flex-col">
          <h1 className="text-4xl mb-1 font-bold">{doctor.name}</h1>
          <p className="text-blue-600 font-medium">{doctor.specialization}</p>
          <p className="mt-4 text-gray-600">{doctor.bio}</p>

          {/* Info Cards */}
          <div className="mt-6 grid grid-cols-2 ">
            <div className="flex items-center gap-3 p-3">
              <Mail className="text-blue-600" />
              <div>
                <p className="font-semibold">Email</p>
                <p className="text-gray-500 text-sm">{doctor.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3">
              <Phone className="text-blue-600" />
              <div>
                <p className="font-semibold">Phone</p>
                <p className="text-gray-500 text-sm">{doctor.phone}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 ">
              <MapPin className="text-blue-600" />
              <div>
                <p className="font-semibold">Address</p>
                <p className="text-gray-500 text-sm">{doctor.address}</p>
              </div>
            </div>

            <div className="flex items-center gap-3  p-3">
              <Briefcase className="text-blue-600" />
              <div>
                <p className="font-semibold">Experience</p>
                <p className="text-gray-500 text-sm">{doctor.experience}</p>
              </div>
            </div>
          </div>

          {/* Button */}
          <button className="mt-6  py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition">
            Make Appointment →
          </button>
        </div>
      </div>

      {/* Extra Sections */}
      <div className="mt-16 flex flex-col justify-center items-center">
        <h2 className="text-2xl font-bold mb-3">Introducing the Doctor:</h2>
        <p className="text-gray-600 text-center leading-relaxed">{doctor.intro}</p>

        <h2 className="text-2xl font-bold mt-10 mb-3">Personal Experience</h2>
        <p className="text-gray-600 text-center leading-relaxed mb-8">
          Bring win-win survival techniques to the table. victory to guarantee that a new normal that has developed from generation X <br /> is on the streamlined solution with proactive other dominance moving forward.
        </p>

        {/* Stats */}
        {doctor.stats && (
          <div className="flex flex-wrap gap-8">
            {doctor.stats.map((stat, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center justify-center w-32 h-32 rounded-full border-4 border-blue-400"
              >
                <span className="text-xl font-bold">{stat.value}</span>
                <span className="text-gray-600 text-sm">{stat.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-20">
        <AppointmentForm />
      </div>

     
    </div>

     <div>
        <Pagefooter/>
      </div>
    </>
  );
}

export default TeamDetail; 