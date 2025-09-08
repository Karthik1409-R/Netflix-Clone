"use client";

import React from "react";
import Image, { StaticImageData } from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import sg from "@/app/assets/sg.png";
import gi from "@/app/assets/gi.png";
import raid2 from "@/app/assets/raid2.png";
import ss from "@/app/assets/ss.png";
import mm from "@/app/assets/mm.png";
import heartland from "@/app/assets/heartland.png";
import ajk from "@/app/assets/ajk.png";
import jaat from "@/app/assets/jaat.png";
import hit from "@/app/assets/hit.png";
import thammudu from "@/app/assets/thammudu.png";


type Movie = {
  src: StaticImageData;
  alt: string;
};

export default function Trending(){
  const movies: Movie[] = [
    { src: sg, alt: "Squid Game" },
    { src: gi, alt: "Great Indian" },
    { src: raid2, alt: "Raid 2" },
    { src: ss, alt: "Summer Slam" },
    { src: mm, alt: "Mandala Murders" },
    { src: heartland, alt: "Heartland" },
    { src: ajk, alt: "Aap Jaisa Koi" },
    { src: jaat, alt: "Jaat" },
    { src: hit, alt: "Hit" },
    { src: thammudu, alt: "Thammudu" },
  ];

  return (
    <section className="bg-black px-6 py-6 md:px-8 md:pb-16 lg:px-[80px] xl:px-[148px]">
      <h2 className="text-white text-[18px] mb-4 lg:text-[24px] lg:font-semibold">
        Trending Now
      </h2>

      <Swiper
        slidesPerView={4.9} // How many movies to show at once
        spaceBetween={20}
        navigation={true}
        modules={[Navigation]}
        className="trending-swiper"
      >
        {movies.map((movie, index) => (
          <SwiperSlide key={index} className="relative">
            {/* Big Ranking Number */}
            <span className="absolute -left-4 top-35 -translate-y-1/2 text-white text-[60px] font-bold drop-shadow-lg z-10">
              {index + 1}
            </span>

            {/* Movie Poster */}
            <Image
              src={movie.src}
              alt={movie.alt}
              width={150} // bigger poster
              height={220}
              className="rounded-md"
              priority
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
