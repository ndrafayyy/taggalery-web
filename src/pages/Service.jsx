import React from 'react';
import CardSlider from '../components/CardSlider';

const Service = () => {
  return (
    <div
      className="relative w-full max-w-[1440px] h-[1043px] mx-auto text-white flex flex-col items-center overflow-hidden"
      style={{ backgroundImage: "url('/assets/foto-ServicePage/bg-page.png')" }}
    >
      {/* Elemen dekoratif kanan atas */}
      <div className="absolute -top-4 right-0 z-[1] w-[300px] h-[480px] pointer-events-none">
        <img
          src="/assets/foto-ServicePage/bg-kanan-atas.png"
          alt="Dekoratif kanan atas"
          className="w-full h-full object-contain"
        />
      </div>

      {/* Elemen dekoratif kiri bawah */}
      <div className="absolute -bottom-7 -left-4 z-[1] w-[300px] h-[480px] pointer-events-none">
        <img
          src="/assets/foto-ServicePage/bg-kiri-bawah.png"
          alt="Dekoratif kiri bawah"
          className="w-full h-full object-contain"
        />
      </div>

      {/* Konten utama */}
      <div className="relative z-[2] w-full flex flex-col ">
        <h1 className="mt-20 text-4xl font-bold ml-64">TAGGALLERY'S SERVICES</h1>
        <div className='mb-20'><CardSlider /></div>
      </div>
    </div>
  );
};

export default Service;
