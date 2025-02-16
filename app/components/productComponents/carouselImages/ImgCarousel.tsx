"use client";
import React, { useRef, useState } from "react";

interface Props {
    images: string[];
    title: string;
    className?: string;
}

// Import Swiper React components

import { Swiper as SwiperObject } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Navigation, Thumbs, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";

import "./ImgCarousel.css";
import Image from "next/image";

export default function ImgCarousel({ images, title, className }: Props) {
    const [thumbsSwiper, setThumbsSwiper] = useState<SwiperObject>();
    return (
        <div className={className}>
            <Swiper
                style={{
                    "--swiper-navigation-color": "#fff",
                    "--swiper-pagination-color": "#fff",
                } as React.CSSProperties }
                spaceBetween={10}
                navigation={true}
                thumbs={{ swiper: thumbsSwiper }}
                autoplay={{ delay: 5000 }}
                modules={[FreeMode, Navigation, Thumbs, Autoplay]}
                className="mySwiper2"
            >
                {images.map((image) => (
                    <SwiperSlide key={image}>
                        <Image width={1024} height={800} src={image} alt={title} className="rounded-lg object-fill " />
                    </SwiperSlide>
                ))}
            </Swiper>
            <Swiper
                onSwiper={setThumbsSwiper}
                spaceBetween={10}
                slidesPerView={4}
                freeMode={true}
                watchSlidesProgress={true}
                modules={[FreeMode, Navigation, Thumbs]}
                className="mySwiper flex justify-center w-full"
            >
                {images.map((image) => (
                    <SwiperSlide key={image}>
                        <Image width={300} height={300} src={image} alt={title} className="rounded-lg object-fill" />
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}
