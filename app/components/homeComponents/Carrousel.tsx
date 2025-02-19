"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import Image from "next/image";

export default function Carrousel() {
    return (
        <Swiper
            loop={true}
            modules={[EffectFade, Autoplay]}
            effect="fade"
            slidesPerView={1}
            autoplay={{
                delay: 2500,
                disableOnInteraction: false,
            }}
            className="w-full h-full "
        >
            <SwiperSlide className=" ">
                <Image src="/images/banner.jpg" width={2688} height={1200} className="object-cover  w-full h-full" priority alt="Banner 1" />
            </SwiperSlide>
            <SwiperSlide>
                {" "}
                <Image src="/images/banner1.jpg" width={2688} height={1200} className="object-cover    w-full h-full  " alt="Banner 2" />
            </SwiperSlide>
            <SwiperSlide>
                {" "}
                <Image src="/images/banner3.jpg" width={2688} height={1200} className="object-cover   w-full   h-full " alt="Banner 3" />
            </SwiperSlide>
            <SwiperSlide>
                {" "}
                <Image src="/images/banner4.jpg" width={2688} height={1200} className="object-cover    w-full  h-full  " alt="Banner 4" />
            </SwiperSlide>
            <SwiperSlide>
                {" "}
                <Image src="/images/banner5.jpg" width={2688} height={1200} className="object-cover   w-full  h-full  " alt="Banner 5" />
            </SwiperSlide>
        </Swiper>
    );
}
