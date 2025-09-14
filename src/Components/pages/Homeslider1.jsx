import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const Homeslider1 = () => {
  const cards = [
    { id: 1, name: "Kathryn Murphy", role: "Medical Assistant", img: "https://i.pravatar.cc/100?img=1", feedback: "Consectetur adipiscing elit. Integer nunc viverra laoreet est the is porta pretium metus aliquam eget maecenas porta nunc viverra." },
    { id: 2, name: "John Doe", role: "Designer", img: "https://i.pravatar.cc/100?img=2", feedback: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas porta nunc viverra Aenean pulvinar maximus leo." },
    { id: 3, name: "Jane Smith", role: "Developer", img: "https://i.pravatar.cc/100?img=3", feedback: "Vivamus luctus urna sed urna ultricies ac tempor dui sagittis. In condimentum facilisis porta." }, 
    { id: 4, name: "Emily Davis", role: "Engineer", img: "https://i.pravatar.cc/100?img=5", feedback: "Mauris blandit aliquet elit, eget tincidunt nibh pulvinar a. Donec sollicitudin molestie malesuada." },
    { id: 5, name: "Emily Davis", role: "Engineer", img: "https://i.pravatar.cc/100?img=5", feedback: "Mauris blandit aliquet elit, eget tincidunt nibh pulvinar a. Donec sollicitudin molestie malesuada." },
    { id: 6, name: "Emily Davis", role: "Engineer", img: "https://i.pravatar.cc/100?img=5", feedback: "Mauris blandit aliquet elit, eget tincidunt nibh pulvinar a. Donec sollicitudin molestie malesuada." },
  ];

  return (
    <div className="w-full flex justify-center py-14 bg-gray-100 relative overflow-hidden max-sm:px-3">
      {/* Left Gradient Shade */}
      <div className="absolute left-0 top-0 w-[34%] h-full bg-gradient-to-r from-gray-100 via-gray-100/80 to-transparent z-20 pointer-events-none max-sm:hidden"></div>

      {/* Right Gradient Shade */}
      <div className="absolute right-0 top-0 w-[34%] h-full bg-gradient-to-l from-gray-100 via-gray-100/80 to-transparent z-20 pointer-events-none max-sm:hidden"></div>

      {/* Nav buttons wrapper (kept, becomes static on small screens) */}
      <div className="flex justify-center items-center relative top-30 gap-8 max-sm:static max-sm:mt-4">
        <div className="swiper-button-prev absolute left-[760px] flex items-center justify-center w-10 h-10 outline outline-black rounded-full shadow-md group cursor-pointer max-sm:static max-sm:w-8 max-sm:h-8">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-6 h-6 text-black group-hover:text-blue-500 max-sm:w-5 max-sm:h-5">
            <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 7L6 18m5-11.868s5.634-.475 6.488.38c.855.854.38 6.488.38 6.488"/>
          </svg>
        </div>

        <div className="swiper-button-next absolute left-[700px]  flex items-center justify-center w-10 h-10 outline outline-black rounded-full shadow-md group cursor-pointer max-sm:static max-sm:w-8 max-sm:h-8">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-6 h-6 text-black group-hover:text-blue-500 rotate-270 max-sm:w-5 max-sm:h-5">
            <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 7L6 18m5-11.868s5.634-.475 6.488.38c.855.854.38 6.488.38 6.488"/>
          </svg>
        </div>
      </div>

      {/* Swiper */}
      <Swiper
        modules={[Autoplay, Navigation]}
        spaceBetween={30}
        // Default desktop settings (kept)
        slidesPerView={3}
        centeredSlides={true}
        loop={true}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        navigation={{
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        }}
        grabCursor={true}
        className="w-full max-w-[1600px] max-sm:max-w-[500px]"
        // BREAKPOINTS: mobile uses 'auto' + centeredSlides:false so slides won't overlap
        breakpoints={{
          0:    { slidesPerView: 'auto', centeredSlides: false, spaceBetween: 16 },
          640:  { slidesPerView: 2,    centeredSlides: true,  spaceBetween: 30 },
          1024: { slidesPerView: 3,    centeredSlides: true,  spaceBetween: 30 },
        }}
      >
        {cards.map((card) => (
          <SwiperSlide
            key={card.id}
            // keep original spacing/padding/etc; add mobile width + prevent shrinking
            className="flex flex-wrap py-6 items-center justify-center transition-all duration-500 max-sm:py-2 max-sm:flex-shrink-0 max-sm:w-[280px] max-sm:max-w-[300px]"
          >
            <div
              className="
                max-w-[500px] w-full rounded-2xl shadow-md p-6 bg-white flex flex-col items-center justify-between text-center
                transition-all duration-500 relative
                swiper-slide-active:scale-105 swiper-slide-active:shadow-xl
                
              "
            >
              {/* Profile Badge */}
              <div className="absolute z-30 bottom-20 left-1/2 -translate-x-1/2 bg-blue-500 w-[70%] max-w-[280px] py-3 rounded-full px-4 text-white flex items-center shadow-md max-sm:w-[85%] max-sm:py-2 max-sm:px-3">
                <img src={card.img} alt={card.name} className="w-12 h-12 rounded-full mr-3 max-sm:w-10 max-sm:h-10" />
                <div className="text-left">
                  <h3 className="font-bold text-sm max-sm:text-xs">{card.name}</h3>
                  <p className="text-sm max-sm:text-[10px]">{card.role}</p>
                </div>
              </div>

              {/* Feedback */}
              <p className="text-gray-600 text-sm mt-12 max-sm:mt-16 max-sm:text-xs">{card.feedback}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Homeslider1;
