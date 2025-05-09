import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Autoplay, Navigation } from "swiper/modules";
import AppCard from "../AppCard";

const Slider = ({ title, suggestedApps }) => {
  return (
    <div className="">
      <h2 className="text-sm font-semibold md:mb-4 text-accent/80">{title}</h2>

      <Swiper
        spaceBetween={10}
        breakpoints={{
          0: {
            slidesPerView: 1,
          },
          640: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 2,
          },
          1536: {
            slidesPerView: 3,
          },
        }}
        autoplay={{
          delay: 10000,
          disableOnInteraction: false,
        }}
        loop={true}
        navigation={true}
        modules={[Autoplay, Navigation]}
        className="mySwiper customSwiper"
      >
        {suggestedApps.map((app) => (
          <SwiperSlide key={app.id}>
            <AppCard app={app} isSlider={true}></AppCard>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Slider;
