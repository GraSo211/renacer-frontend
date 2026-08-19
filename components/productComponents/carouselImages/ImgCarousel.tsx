"use client";
import React, { useState } from "react";

interface Props {
    images: string[];
    title: string;
    className?: string;
}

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
                style={
                    {
                        "--swiper-navigation-color": "#c97f24",
                        "--swiper-pagination-color": "#c97f24",
                    } as React.CSSProperties
                }
                spaceBetween={10}
                navigation={true}
                thumbs={{ swiper: thumbsSwiper }}
                autoplay={{ delay: 5000 }}
                modules={[FreeMode, Navigation, Thumbs, Autoplay]}
                className="mySwiper2"
            >
                {images.map((image, index) => (
                    <SwiperSlide key={image}>
                        <Image
                            width={2000}
                            height={2000}
                            src={image}
                            alt={`${title} — imagen ${index + 1} de ${images.length}`}
                            className="rounded-lg object-cover"
                        />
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
                {images.map((image, index) => (
                    <SwiperSlide key={image}>
                        <Image
                            width={300}
                            height={300}
                            src={image}
                            alt={`Miniatura ${index + 1} de ${title}`}
                            className="rounded-lg object-cover"
                        />
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}
