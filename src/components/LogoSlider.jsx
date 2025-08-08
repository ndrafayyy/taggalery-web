// src/components/LogoSlider.jsx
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
  return (
    <div className="relative max-w-5xl mx-auto py-10 px-16">
      <Swiper
        modules={[Autoplay, Navigation]}
        navigation
        loop
        centeredSlides
        slidesPerView={1.5}
        spaceBetween={50}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        className="group"
      >
        {loopChunks.map((chunk, idx) => (
          <SwiperSlide key={idx}>
            {({ isActive }) => (
              <div
                className={`transition-transform duration-500 ease-in-out ${
                  isActive ? 'scale-100' : 'scale-90 opacity-50'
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
