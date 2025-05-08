import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Autoplay, Navigation } from "swiper/modules";
import StarRating from "../StarRating";

const Slider = ({ title, suggestedApps }) => {
  return (
    <div className="pt-18">
      <h2 className="text-sm font-semibold md:mb-4 text-accent/80">{title}</h2>

      <Swiper
        spaceBetween={30}
        //   slidesPerView={3}
        breakpoints={{
          0: {
            slidesPerView: 1,
          },
          640: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 3,
          },
        }}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        loop={true}
        navigation={true}
        modules={[Autoplay, Navigation]}
        className="mySwiper customSwiper"
      >
        {suggestedApps.map((app) => (
          <SwiperSlide key={app.id}>
            <div className="bg-secondary/10 rounded-lg p-4">
              <img
                src={app.banner}
                alt={app.name}
                className="w-full md:h-80 object-cover rounded-lg mb-3"
              />
              <div className="flex items-center gap-4">
                <img
                  className="w-12 h-12 rounded-md"
                  src={app.thumbnail}
                  alt={app.name}
                />
                <div>
                  <h3 className="font-semibold text-primary">{app.name}</h3>
                  <p className="text-sm text-gray-600">{app.developer}</p>
                  <StarRating rating={app.rating} />
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}

        {/* <SwiperSlide>
        <img
          className="w-full rounded-xl"
          src="https://i.ibb.co.com/PsnC5v68/1.png"
          alt=""
        />
      </SwiperSlide>
      <SwiperSlide>
        <img
          className="w-full rounded-xl"
          src="https://i.ibb.co.com/wZv4DxNd/2.png"
          alt=""
        />
      </SwiperSlide>
      <SwiperSlide>
        <img
          className="w-full rounded-xl"
          src="https://i.ibb.co.com/0jXWxC7N/3.png"
          alt=""
        />
      </SwiperSlide>
      <SwiperSlide>
        <img
          className="w-full rounded-xl"
          src="https://i.ibb.co.com/Kc7CPQff/4.png"
          alt=""
        />
      </SwiperSlide> */}
      </Swiper>
    </div>
  );
};

export default Slider;
