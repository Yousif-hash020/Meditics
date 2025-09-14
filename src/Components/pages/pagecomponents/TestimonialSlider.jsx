import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { FaQuoteLeft } from "react-icons/fa";

import "swiper/css";

// Dummy Data
const testimonials = [
  {
    id: 1,
    text: "Lorem ipsum dolor sit amet consectetur adipiscing elit. Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula.",
    name: "Kathryn Murphy",
    role: "Medical Assistant",
    img: "https://meditics.temptics.com/assets/img/reviewer-1.jpg",
  },
  {
    id: 2,
    text: "Pellentesque sit amet sapien fringilla, mattis ligula consectetur adipiscing elit. Ut et massa mi. Aliquam in hendrerit urna.",
    name: "John Doe",
    role: "Medical Assistant",
    img: "https://meditics.temptics.com/assets/img/reviewer-1.jpg",
  },
  {
    id: 3,
    text: "Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula. Lorem ipsum dolor sit amet consectetur.",
    name: "Sarah Lee",
    role: "Medical Assistant",
    img: "https://meditics.temptics.com/assets/img/reviewer-1.jpg",
  },
];

function TestimonialSlider() {
  const swiperRef = useRef(null);

  return (
    <div className="max-w-3xl mx-auto py-16 px-4 text-center max-sm:px-2 max-sm:py-10">
      <Swiper
        modules={[Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        grabCursor={true}
        loop={true}
        className="max-sm:w-[400px]"
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
      >
        {testimonials.map((t) => (
          <SwiperSlide key={t.id}>
            {/* Main Card */}
            <div className="bg-white rounded-2xl shadow-xl p-8 h-[295px] w-[520px] mx-auto max-sm:w-[300px] max-sm:h-auto max-sm:p-4">
              <FaQuoteLeft className="text-blue-600 text-4xl mb-4" />

              <p className="text-gray-600 italic leading-relaxed line-clamp-4 max-sm:text-sm">
                {t.text}
              </p>

              <div className="my-6 border-t border-gray-200 max-sm:my-4"></div>

              <div className="flex items-center gap-4 max-sm:gap-3 max-sm:justify-center">
                <img
                  src={t.img}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover max-sm:w-10 max-sm:h-10"
                />
                <div className="max-sm:text-left">
                  <h4 className="font-bold text-gray-900 text-base max-sm:text-sm">
                    {t.name}
                  </h4>
                  <p className="text-gray-500 text-sm max-sm:text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Controls */}
      <div className="flex justify-center gap-6 mt-6 relative bottom-39 right-[730px] max-sm:static max-sm:mt-4">
        {/* Prev Button */}
        <button
          onClick={() => swiperRef.current.slidePrev()}
          className="p-3 border border-black rounded-full group transition max-sm:p-2"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            className="w-6 h-6 text-black group-hover:text-blue-500 max-sm:w-5 max-sm:h-5"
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

        {/* Next Button */}
        <button
          onClick={() => swiperRef.current.slideNext()}
          className="p-3 border border-black rounded-full group transition max-sm:p-2"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            className="w-6 h-6 text-black group-hover:text-blue-500 rotate-180 max-sm:w-5 max-sm:h-5"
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
  );
}

export default TestimonialSlider;
