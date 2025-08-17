// src/components/LogoSlider.jsx
import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';

import LogoGridCard from './LogoGridCard';

// 1. Ambil semua logo
const totalLogos = 48;
const logos = Array.from({ length: totalLogos }, (_, i) => `/assets/logos/logo-${i}.png`);

// 2. Pecah menjadi kelompok berisi 16 logo (4x4 grid)
const chunkSize = 16;
const logoChunks = [];
for (let i = 0; i < logos.length; i += chunkSize) {
  logoChunks.push(logos.slice(i, i + chunkSize));
}

// 3. Gandakan agar swiper bisa looping
const loopChunks = [...logoChunks, ...logoChunks]; // 6 slides total

const LogoSlider = () => {
  const swiperNavPrevRef = useRef(null);
  const swiperNavNextRef = useRef(null);

  return (
    <div className="relative max-w-6xl mx-auto py-10 px-36 bg-transparent">
      {/* Tombol navigasi kustom diletakkan di luar kontainer Swiper */}
      <div
        ref={swiperNavPrevRef}
        className="absolute left-0 top-1/2 -translate-y-1/2 cursor-pointer z-10 p-2 text-white "
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-8 h-8"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 19.5L8.25 12l7.5-7.5"
          />
        </svg>
      </div>
      <div
        ref={swiperNavNextRef}
        className="absolute right-0 top-1/2 -translate-y-1/2 cursor-pointer z-10 p-2 text-white "
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-8 h-8"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8.25 4.5l7.5 7.5-7.5 7.5"
          />
        </svg>
      </div>

      <Swiper
        modules={[Autoplay, Navigation]}
        // Menghubungkan tombol kustom dengan Swiper
        navigation={{
          prevEl: swiperNavPrevRef.current,
          nextEl: swiperNavNextRef.current,
        }}
        loop
        centeredSlides
        slidesPerView={2}
        spaceBetween={-200}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        // Memastikan ref terhubung sebelum Swiper diinisialisasi
        onBeforeInit={(swiper) => {
          if (swiper.params.navigation) {
            swiper.params.navigation.prevEl = swiperNavPrevRef.current;
            swiper.params.navigation.nextEl = swiperNavNextRef.current;
          }
        }}
        className="group"
      >
        {loopChunks.map((chunk, idx) => (
          <SwiperSlide key={idx}>
            {({ isActive }) => (
              <div
                className={`transition-transform duration-500 ease-in-out ${
                  isActive ? 'scale-100' : 'scale-70 opacity-50'
                }`}
              >
                <LogoGridCard logos={chunk} />
              </div>
            )}
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default LogoSlider;