import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function App() {
  return (
    <div style={{ width: "600px", margin: "50px auto" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        Image Slider Task
      </h2>

      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={20}
        slidesPerView={1}
        navigation
        pagination={{ type: "progressbar" }} 
        style={{
          borderRadius: "15px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
          position: "relative",
        }}
      >
        <SwiperSlide>
          <img
            src="https://picsum.photos/600/300?random=1"
            alt="Slide 1"
            style={{ width: "100%", borderRadius: "15px" }}
          />
        </SwiperSlide>

        <SwiperSlide>
          <img
            src="https://picsum.photos/600/300?random=2"
            alt="Slide 2"
            style={{ width: "100%", borderRadius: "15px" }}
          />
        </SwiperSlide>

        <SwiperSlide>
          <img
            src="https://picsum.photos/600/300?random=3"
            alt="Slide 3"
            style={{ width: "100%", borderRadius: "15px" }}
          />
        </SwiperSlide>

        <SwiperSlide>
          <img
            src="https://picsum.photos/600/300?random=4"
            alt="Slide 4"
            style={{ width: "100%", borderRadius: "15px" }}
          />
        </SwiperSlide>
      </Swiper>
    </div>
  );
}