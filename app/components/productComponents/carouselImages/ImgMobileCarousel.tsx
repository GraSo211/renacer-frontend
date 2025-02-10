"use client";
import React from "react";

interface Props {
    images: string[];
    title: string;
    className?: string;
}

// Import Swiper React components

import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Pagination, Thumbs, Autoplay,  } from "swiper/modules";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";

import "./ImgCarousel.css";
import Image from "next/image";

export default function ImgMobileCarousel({ images, title, className }: Props) {
    return (
        <div className={className}>
            <Swiper
                style={{
                    width: "100vw",
                    height: "500px",
                }}
               
                autoplay={{ delay: 5000 }}
                pagination={{ clickable: true }}
                modules={[FreeMode, Autoplay,  Pagination]}
                className="mySwiper2"
            >
                {images.map((image) => (
                    <SwiperSlide key={image}>
                        <Image width={1024} height={800} src={image} alt={title} className=" object-fill" />
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}
