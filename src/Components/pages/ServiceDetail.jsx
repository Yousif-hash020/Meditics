import React from "react";
import { useParams } from "react-router-dom";
import ServiceExtraDetails from "./pagecomponents/ServiceExtraDetails";
import Pagehero from "./pagecomponents/Pagehero";
import Pagefooter from "./pagecomponents/Pagefooter";

const services = [
  {
    id: "1",
    title: "Personalized Clinical Pathology",
    img: "https://meditics.temptics.com/assets/img/service-details-img.jpg",
    text: (
      <>
        Our Clinical Pathology service focuses on diagnosing diseases through
        laboratory <br />
        analysis of blood, urine, and other body fluids. With accurate testing
        methods, <br />
        we help provide critical insights for effective treatment and better
        patient care.
      </>
    ),
  },
  {
    id: "2",
    title: "Personalized Histopathology",
    img: "https://meditics.temptics.com/assets/img/service-details-img.jpg",
    text: (
      <>
        Our Histopathology service specializes in the microscopic examination of
        tissues to detect <br />
        abnormalities and disease conditions. By identifying cellular changes
        early, <br />
        we support accurate diagnosis and timely medical intervention.
      </>
    ),
  },
  {
    id: "3",
    title: "Personalized Biochemistry",
    img: "https://meditics.temptics.com/assets/img/service-details-img.jpg",
    text: (
      <>
        Our Biochemistry service provides detailed analysis of enzymes,
        hormones, and other <br />
        chemical substances in the body. These tests help in monitoring organ
        function, <br />
        detecting imbalances, and guiding personalized treatment plans.
      </>
    ),
  },
  {
    id: "4",
    title: "Personalized Hematology (Blood Tests)",
    img: "https://meditics.temptics.com/assets/img/service-details-img.jpg",
    text: (
      <>
        Our Hematology service covers a wide range of blood tests designed to
        detect <br />
        disorders like anemia, infections, and clotting issues. With precise
        reports, <br />
        we ensure better diagnosis and effective health management.
      </>
    ),
  },
  {
    id: "5",
    title: "Personalized Urine & Stool Analysis",
    img: "https://meditics.temptics.com/assets/img/service-details-img.jpg",
    text: (
      <>
        Our Urine & Stool Analysis service helps identify infections, digestive
        issues, <br />
        and metabolic conditions. These routine tests play a vital role in early
        detection, <br />
        treatment planning, and maintaining overall well-being.
      </>
    ),
  },
  {
    id: "6",
    title: "Personalized Hemoglobin (Hb)",
    img: "https://meditics.temptics.com/assets/img/service-details-img.jpg",
    text: (
      <>
        Our Hemoglobin (Hb) test measures the level of hemoglobin in your blood
        to detect <br />
        anemia, nutritional deficiencies, and other health conditions. This test
        ensures <br />
        proper monitoring of your blood health and vitality.
      </>
    ),
  },
];

function ServiceDetail() {
  const { id } = useParams();
  const service = services.find((s) => s.id === id) || services[0];

  return (
    <>
      <Pagehero />

      <div className="m-8 max-w-6xl mx-auto flex flex-col lg:flex-row">
        {/* Left Side */}
        <div className="flex flex-col bg-white">
          {/* Image */}
          <div className="flex">
            <img
              src={service.img}
              alt={service.title}
              className="w-[75%] ml-10 mb-4 rounded-2xl shadow-md max-sm:ml-10 max-sm:w-[70%]"
            />
          </div>

          {/* Info */}
          <div className="flex flex-col ml-10 mb-6 max-sm:pr-10">
            <h1 className="text-3xl font-bold max-sm:text-[25px]">
              {service.title}
            </h1>
            <p className="mt-4 text-gray-600 max-sm:text-[14px] max-sm:text-justify">
              {service.text}
            </p>
          </div>

          {/* Extra Details */}
          <ServiceExtraDetails />
        </div>

        {/* Right Sidebar */}
        <div className="flex flex-col lg:w-[331px] relative right-20 max-sm:relative max-sm:left-4 max-sm:w-[86%] max-sm:m-4">
          <div className="p-4 w-full lg:w-[331px] rounded-lg bg-[#F2F2F2] mb-4 flex flex-col">
            <h1 className="text-2xl font-semibold pl-4">Categories</h1>

            {[
              ["Health & Wellness", "(08)"],
              ["Preventive Care", "(11)"],
              ["Nutrition & Lifestyle", "(18)"],
              ["Senior & Geriatric Care", "(11)"],
              ["Medical Education & Tip", "(07)"],
              ["Surgery & Recovery", "(07)"],
            ].map(([name, count], i) => (
              <div
                key={i}
                className="flex justify-between mt-2 text-[14px] ml-6 mr-6 py-2 rounded-md transition-all duration-300 ease-in-out hover:px-6 hover:bg-blue-500 hover:text-white"
              >
                <p>{name}</p>
                <p>{count}</p>
              </div>
            ))}
          </div>

          {/* Contact Card */}
          <div className="bg-gradient-to-r from-[#071F37] to-[#253F7D] mb-4 rounded-lg flex flex-col p-8">
            <h1 className="text-[22px] text-white font-semibold mt-8">
              Have Additional Questions?
            </h1>
            <hr className="text-gray-800 w-[80%] px-8 mt-3" />

            <p className="text-[13.4px] mt-4 text-white">
              3rd Avenue, 83 Manhattan, London, UK
            </p>
            <h1 className="text-white text-[19px] py-3 hover:text-blue-500">
              +1890 123 456
            </h1>
            <h1 className="text-[14px] text-white mb-8 hover:text-blue-500">
              Support@example.com
            </h1>

            <div className="flex justify-center">
              <button className="group bg-[#DBE9A1] text-black px-[15px] gap-2 py-3 rounded-[4px] hover:bg-[#041C33] hover:text-[#DBE9A1] transition flex mb-8">
                Contact Us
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

      <Pagefooter />
    </>
  );
}

export default ServiceDetail;
