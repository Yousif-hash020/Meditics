import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const Homeslider2 = () => {
    const cards = [
        { id: 1, img: "https://meditics.temptics.com/assets/img/client-logo.svg" },
        { id: 2, img: "https://meditics.temptics.com/assets/img/client-logo.svg" },
        { id: 3, img: "https://meditics.temptics.com/assets/img/client-logo.svg" },
        { id: 4, img: "https://meditics.temptics.com/assets/img/client-logo.svg" },
        { id: 5, img: "https://meditics.temptics.com/assets/img/client-logo.svg" },
        { id: 6, img: "https://meditics.temptics.com/assets/img/client-logo.svg" },
        { id: 7, img: "https://meditics.temptics.com/assets/img/client-logo.svg" },
        { id: 8, img: "https://meditics.temptics.com/assets/img/client-logo.svg" },
        { id: 9, img: "https://meditics.temptics.com/assets/img/client-logo.svg" },
        { id: 10, img: "https://meditics.temptics.com/assets/img/client-logo.svg" },
        { id: 11, img: "https://meditics.temptics.com/assets/img/client-logo.svg" },
        { id: 12, img: "https://meditics.temptics.com/assets/img/client-logo.svg" },
    ];

    return (
        <div className="w-full flex justify-center overflow-hidden">
            <Swiper
                modules={[Autoplay, Navigation]}
                spaceBetween={2}
                slidesPerView={6}
                centeredSlides={true}
                loop={true}
                autoplay={{ delay: 2000, disableOnInteraction: false }}
                grabCursor={true}
                className="w-[1070px] max-sm:w-[400px]"
                breakpoints={{
                    0: { slidesPerView: 2 },      // phones
                    640: { slidesPerView: 3 },    // tablets
                    1024: { slidesPerView: 6 },   // desktops
                }}
            >
                {cards.map((card) => (
                    <SwiperSlide
                        key={card.id}
                        className="flex items-center justify-center transition-all duration-500"
                    >
                        <div>
                            <img
                                src={card.img}
                                alt={`logo-${card.id}`}
                                className="w-28 h-28"
                            />
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default Homeslider2;
