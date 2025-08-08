import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// Data untuk slide pertama
const slideOneData = [
  { name: 'Triwanda Tirta Aditya', role: 'Founder & CEO', image: '/images/triwanda.jpg' },
  { name: 'Gitta', role: 'Project Manager', image: '/images/gitta.jpg' },
  { name: 'Rizky', role: 'Videographer', image: '/images/rizky.jpg' },
  { name: 'Ghana', role: 'Sosmed Spesialist', image: '/images/ghana.jpg' },
];

// Data untuk slide kedua dan seterusnya (6 kartu per slide)
// Contoh ini menggunakan 12 data, yang akan dibagi menjadi 2 slide
const slideTwoData = Array(12).fill({
  name: 'Team Member',
  role: 'Specialist',
  image: '/images/default_member.jpg'
});

// Fungsi untuk memecah array menjadi chunk (bagian-bagian kecil)
const chunkArray = (arr, size) => {
  const chunkedArr = [];
  for (let i = 0; i < arr.length; i += size) {
    chunkedArr.push(arr.slice(i, i + size));
  }
  return chunkedArr;
};

const SliderTeam = () => {
  const chunkedMembers = chunkArray(slideTwoData, 6); // Membagi data menjadi kelompok 6

  return (
    <div className=" text-white py-20 px-4 md:px-12">
      <h2 className="text-3xl font-bold text-center mb-10">MEET OUR CREATIVE TEAM</h2>

      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={50}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        className="mySwiper"
      >
        {/* ==================================== */}
        {/* SLIDE 1: FOUNDER DAN 3 ANGGOTA TIM   */}
        {/* ==================================== */}
        <SwiperSlide>
          <div className="flex flex-col items-center">
            {/* Card Founder di tengah atas */}
            <div className="w-61 h-80 mb-10 p-6 bg-red-600 rounded-lg text-center">
              <div className="w-32 h-32 mx-auto rounded-full overflow-hidden mb-4 border-4 border-white">
                <img src={slideOneData[0].image} alt={slideOneData[0].name} className="w-full h-full object-cover" />
              </div>
              <h3 className="text-xl font-bold">{slideOneData[0].name}</h3>
              <p className="text-sm">{slideOneData[0].role}</p>
              {/* Social media icons */}
            </div>

            {/* Grid 3 anggota tim */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-3xl h-82 ">
              {slideOneData.slice(1).map((member, index) => (
                <div key={index} className="bg-red-600 p-6 rounded-lg text-center">
                  <div className="w-32 h-32 mx-auto rounded-full overflow-hidden mb-4 border-4 border-white">
                    <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                  </div>
                  <h3 className="text-lg font-bold">{member.name}</h3>
                  <p className="text-sm">{member.role}</p>
                  {/* Social media icons */}
                </div>
              ))}
            </div>
          </div>
        </SwiperSlide>

        {/* ========================================= */}
        {/* SLIDE BERIKUTNYA: 6 KARTU (2 baris x 3 kolom) */}
        {/* ========================================= */}
        {chunkedMembers.map((chunk, slideIndex) => (
          <SwiperSlide key={slideIndex}>
            <div className="grid grid-cols-3 gap-y-8 gap-x-4">
              {chunk.map((member, index) => (
                <div key={index} className="bg-red-600 p-6 rounded-lg text-center">
                  <div className="w-24 h-24 mx-auto rounded-full overflow-hidden mb-4 border-4 border-white">
                    <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                  </div>
                  <h3 className="text-lg font-bold">{member.name}</h3>
                  <p className="text-sm">{member.role}</p>
                  {/* Social media icons */}
                </div>
              ))}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default SliderTeam;

// // ini kode nya ya
// \import React, { useState, useEffect } from 'react';
// import { Swiper, SwiperSlide, useSwiper } from 'swiper/react';
// import { Pagination } from 'swiper/modules';
// import 'swiper/css';
// import 'swiper/css/pagination';

// // Data untuk slide pertama
// const slideOneData = [
//   { name: 'Triwanda Tirta Aditya', role: 'Founder & CEO', image: '/images/triwanda.jpg' },
//   { name: 'Gitta', role: 'Project Manager', image: '/images/gitta.jpg' },
//   { name: 'Rizky', role: 'Videographer', image: '/images/rizky.jpg' },
//   { name: 'Ghana', role: 'Sosmed Spesialist', image: '/images/ghana.jpg' },
// ];

// // Data untuk slide kedua dan seterusnya (6 kartu per slide)
// const slideTwoData = Array(12).fill({
//   name: 'Team Member',
//   role: 'Specialist',
//   image: '/images/default_member.jpg'
// });

// const chunkArray = (arr, size) => {
//   const chunkedArr = [];
//   for (let i = 0; i < arr.length; i += size) {
//     chunkedArr.push(arr.slice(i, i + size));
//   }
//   return chunkedArr;
// };

// // ===========================================
// // KOMPONEN TOMBOL NAVIGASI KUSTOM
// // ===========================================
// const SwiperNavButtons = () => {
//   const swiper = useSwiper();
//   const [isBeginning, setIsBeginning] = useState(true);
//   const [isEnd, setIsEnd] = useState(false);

//   useEffect(() => {
//     // Memperbarui state saat slide berubah
//     swiper.on('slideChange', () => {
//       setIsBeginning(swiper.isBeginning);
//       setIsEnd(swiper.isEnd);
//     });
//   }, [swiper]);

//   return (
//     <div className="flex justify-between items-center absolute top-1/2 left-0 right-0 z-10 transform -translate-y-1/2 px-4 md:px-12">
//       <button 
//         onClick={() => swiper.slidePrev()} 
//         className={`bg-red-600 text-white rounded-full w-10 h-10 flex items-center justify-center transition-all duration-300 ${isBeginning ? 'opacity-0 cursor-default' : 'opacity-100'}`}
//         disabled={isBeginning}
//       >
//         <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
//         </svg>
//       </button>
//       <button 
//         onClick={() => swiper.slideNext()} 
//         className={`bg-red-600 text-white rounded-full w-10 h-10 flex items-center justify-center transition-all duration-300 ${isEnd ? 'opacity-0 cursor-default' : 'opacity-100'}`}
//         disabled={isEnd}
//       >
//         <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//         </svg>
//       </button>
//     </div>
//   );
// };
// // ===========================================

// const SliderTeam = () => {
//   const chunkedMembers = chunkArray(slideTwoData, 6);

//   return (
//     <div className=" text-white py-20 px-4 md:px-12 relative">
//       <h2 className="text-3xl font-bold text-center mb-10">MEET OUR CREATIVE TEAM</h2>

//       <Swiper
//         modules={[Pagination]}
//         spaceBetween={50}
//         slidesPerView={1}
//         pagination={{ clickable: true }}
//         className="mySwiper"
//       >
//         {/* ==================================== */}
//         {/* SLIDE 1: FOUNDER DAN 3 ANGGOTA TIM   */}
//         {/* ==================================== */}
//         <SwiperSlide>
//           <div className="flex flex-col items-center">
//             {/* Card Founder */}
//             <div className="relative w-80 h-100  mb-10 p-6 bg-red-600 rounded-lg text-center transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:z-10 cursor-pointer">
//               {/* Konten Founder */}
//             </div>

//             {/* Grid 3 anggota tim */}
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
//               {slideOneData.slice(1).map((member, index) => (
//                 <div key={index} className="relative bg-red-600 p-6 rounded-lg text-center transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:z-10 cursor-pointer">
//                   {/* Konten anggota tim */}
//                 </div>
//               ))}
//             </div>
//           </div>
//         </SwiperSlide>

//         {/* ========================================= */}
//         {/* SLIDE BERIKUTNYA: 6 KARTU                  */}
//         {/* ========================================= */}
//         {chunkedMembers.map((chunk, slideIndex) => (
//           <SwiperSlide key={slideIndex}>
//             <div className="grid grid-cols-3 gap-y-8 gap-x-4">
//               {chunk.map((member, index) => (
//                 <div key={index} className="relative bg-red-600 p-6 rounded-lg text-center transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:z-10 cursor-pointer">
//                   {/* Konten anggota tim */}
//                 </div>
//               ))}
//             </div>
//           </SwiperSlide>
//         ))}

//         {/* Tombol navigasi kustom di sini */}
//         <SwiperNavButtons />
//       </Swiper>
//     </div>
//   );
// };

// export default SliderTeam;