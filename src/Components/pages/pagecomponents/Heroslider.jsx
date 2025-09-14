import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { FaQuoteLeft } from "react-icons/fa";

import "swiper/css";

// Dummy Data
const testimonials = [
    {
        id: 1,
        text: "Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula. Lorem ipsum dolor sit amet consectetur.",
        name: "— Robel Roy .USY",


    },
    {
        id: 2,
        text: "Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula. Lorem ipsum dolor sit amet consectetur.",
        name: "— Robel Roy .USY",


    },
    {
        id: 3,
        text: "Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula. Lorem ipsum dolor sit amet consectetur.",
        name: "— Robel Roy .USY",

    },
];

function Heroslider() {
    const swiperRef = useRef(null);

    return (
        <div className="max-w-3xl mx-auto py-16 text-center">
            <Swiper
                modules={[Autoplay]}
                spaceBetween={16}  
                slidesPerView={"auto"}  
                centeredSlides={true}       
                loop={true}
                speed={600}            
                autoplay={{ delay: 4000, disableOnInteraction: false }}
                slideToClickedSlide={true}
                className="!w-[380px] max-sm:w-[200px]"      
            >


                {testimonials.map((t) => (
                    <SwiperSlide key={t.id}>
                        {/* Main Card */}

                        <div className="">
                            <div className="bg-[#23384C] rounded-2xl shadow-xl p-8 py-3 ]">


                                <p className="text-white italic leading-relaxed line-clamp-4">
                                    {t.text}
                                </p>


                                <div className="flex items-center gap-4 py-3">

                                    <div>
                                        <h4 className="font-semibold text-[#DBE9A1]">{t.name}</h4>

                                    </div>

                                    <FaQuoteLeft className="text-[#1F4169] text-2xl rotate-180 relative top-8 left-20 " />
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>


        </div>
    );
}

export default Heroslider;
