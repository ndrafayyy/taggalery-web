import React, { useState, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/solid';

const OurWorksGallery = () => {
  const [activeTab, setActiveTab] = useState('CLIENT FEEDBACK');
  const swiperRef = useRef(null);

  const tabs = [
    'CLIENT FEEDBACK',
    'VIDEO PRODUCTION',
    'PHOTO CONTENT',
    'DESIGN CONTENT',
    'LOGO DESIGN CONCEPT',
    'BRAND IDENTITY',
    'DRONE IMAGE',
    'TRAINING',
    'COMMERCIAL PHOTOGRAPHY',
  ];

  const clientFeedbackSlides = [
    [
      {
        type: 'review',
        title: '"BEST SERVICE"',
        text: 'Bisa dihubungi kapan saja, editornya mantap. Suka dengan hasil kerja timnya. Thanks Taggallery',
        company: 'PT. LOREMIPSUM',
      },
      {
        type: 'image',
        src: '/assets/foto-GalleryPage/client-1.png',
      },
      {
        type: 'image',
        src: '/assets/foto-GalleryPage/client-2.png',
      },
      {
        type: 'review',
        title: '"BEST SERVICE"',
        text: 'Bisa dihubungi kapan saja, editornya mantap. Suka dengan hasil kerja timnya. Thanks Taggallery',
        company: 'PT. LOREMIPSUM',
      },
    ],
    [
      {
        type: 'review',
        title: '"GREAT WORK"',
        text: 'Hasilnya sangat memuaskan dan sesuai ekspektasi. Timnya profesional dan responsif.',
        company: 'PT. JAYA MAKMUR',
      },
      {
        type: 'image',
        src: '/assets/foto-GalleryPage/client-1.png',
      },
      {
        type: 'image',
        src: '/assets/foto-GalleryPage/client-2.png',
      },
      {
        type: 'review',
        title: '"AWESOME SERVICE"',
        text: 'Sangat senang dengan hasilnya. Timnya sangat kreatif.',
        company: 'PT. MAJU BERSAMA',
      },
    ],
  ];
  const videoProductionSlides = [
  [
    { type: 'image', src: '/assets/foto-GalleryPage/client-1.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/client-2.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/client-1.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/client-2.png' },
  ],
  [
    { type: 'image', src: '/assets/foto-GalleryPage/client-2.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/client-1.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/client-2.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/client-1.png' },
  ],
];



  // Tambahkan array khusus untuk PHOTO CONTENT
const photoContentSlides = [
  [
    { type: 'image', src: '/assets/foto-GalleryPage/photo-1.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/photo-2.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/photo-3.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/photo-4.png' },
  ],
  [
    { type: 'image', src: '/assets/foto-GalleryPage/photo-4.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/photo-3.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/photo-2.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/photo-2.png' },
  ],
];
const ContentSlides = [
  [
    { type: 'image', src: '/assets/foto-GalleryPage/client-1.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/client-2.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/client-2.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/client-1.png' },
  ],
  [
    { type: 'image', src: '/assets/foto-GalleryPage/client-1.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/client-2.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/foto-7.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/foto-8.png' },
  ],
];
const designContentSlides = [
  [
    { type: 'image', src: '/assets/foto-GalleryPage/desain-1.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/desain-2.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/desain-3.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/desain-4.png' },
  ],
  [
    { type: 'image', src: '/assets/foto-GalleryPage/desain-4.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/desain-3.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/desain-2.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/desain-1.png' },
  ],
];
const logoDesignConceptSlides = [
  [
    { type: 'image', src: '/assets/foto-GalleryPage/logo-1.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/logo-2.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/logo-3.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/logo-4.png' },
  ],
  [
    { type: 'image', src: '/assets/foto-GalleryPage/logo-4.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/logo-3.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/logo-2.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/logo-1.png' },
  ],
];
const brandIdentitySlides = [
  [
    { type: 'image', src: '/assets/foto-GalleryPage/brand-1.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/brand-2.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/brand-3.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/brand-4.png' },
  ],
  [
    { type: 'image', src: '/assets/foto-GalleryPage/brand-4.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/brand-3.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/brand-2.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/brand-1.png' },
  ],
];
const droneImageSlides = [
  [
    { type: 'image', src: '/assets/foto-GalleryPage/drone-1.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/drone-2.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/drone-3.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/drone-4.png' },
  ],
  [
    { type: 'image', src: '/assets/foto-GalleryPage/drone-4.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/drone-3.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/drone-2.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/drone-1.png' },
  ],
];
const trainingSlides = [
  [
    { type: 'image', src: '/assets/foto-GalleryPage/training-1.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/training-2.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/training-3.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/training-4.png' },
  ],
  [
    { type: 'image', src: '/assets/foto-GalleryPage/training-4.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/training-3.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/training-2.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/training-1.png' },
  ],
];
const commercialPhotographySlides = [
  [
    { type: 'image', src: '/assets/foto-GalleryPage/commercial-1.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/commercial-2.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/commercial-3.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/commercial-4.png' },
  ],
  [
    { type: 'image', src: '/assets/foto-GalleryPage/commercial-4.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/commercial-3.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/commercial-2.png' },
    { type: 'image', src: '/assets/foto-GalleryPage/commercial-1.png' },
  ],
];










  const renderContent = () => {
    const itemHeight = 250;
    const gapY = 24; 

    const swiperHeight = itemHeight * 2 + gapY;

    switch (activeTab) {
  case 'CLIENT FEEDBACK':
        return (
          <div className="relative overflow-hidden">
            <Swiper
              ref={swiperRef}
              slidesPerView={1}
              navigation={false}
              modules={[Navigation]}
              loop={true} // Tambahkan properti ini
              className={`h-[${swiperHeight}px]`} 
            >
              {clientFeedbackSlides.map((slideContent, slideIndex) => (
                <SwiperSlide key={slideIndex}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-8 h-full max-w-4xl mx-auto">
                    {slideContent.map((item, itemIndex) => {
                      if (item.type === 'review') {
                        return (
                          <div key={itemIndex} className={`bg-orange-500 text-white text-center p-8 rounded-lg flex flex-col justify-center h-[${itemHeight}px]`}>
                            <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                            <p className="text-lg mb-4">{item.text}</p>
                            <div className="flex items-center space-x-2">
                              <div class="bg-red-700 rounded-full w-6 h-6 flex items-center justify-center border-2 border-black"><i class="ri-user-line text-black"></i></div>
                              <p className="font-semibold text-sm">{item.company}</p>
                            </div>
                          </div>
                        );
                      } else {
                        return (
                          <div key={itemIndex} className={`bg-white rounded-lg overflow-hidden shadow-lg h-[${itemHeight}px]`}>
                            <img src={item.src} alt="Client meeting" className="w-full h-full object-cover" />
                          </div>
                        );
                      }
                    })}
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
            <button
              onClick={() => swiperRef.current.swiper.slidePrev()}
              className="absolute top-1/2 left-4  -translate-y-1/2 p-2 rounded-full text-white z-10 pl-8"
            >
              <ChevronLeftIcon className="w-6 h-6" />
            </button>
            <button
              onClick={() => swiperRef.current.swiper.slideNext()}
              className="absolute top-1/2 right-4 -translate-y-1/2 p-2 rounded-full text-white z-10 pr-8"
            >
              <ChevronRightIcon className="w-6 h-6" />
            </button>
          </div>
        );
      
     
  case 'VIDEO PRODUCTION':
  return (
    <div className="relative overflow-hidden">
      <Swiper
        ref={swiperRef}
        slidesPerView={1}
        navigation={false}
        modules={[Navigation]}
        loop={true}
        className={`h-[${swiperHeight}px]`}
      >
        {videoProductionSlides.map((slideContent, slideIndex) => (
          <SwiperSlide key={slideIndex}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-8 h-full max-w-4xl mx-auto">
              {slideContent.map((item, itemIndex) => (
                <div
                  key={itemIndex}
                  className={`bg-white rounded-lg overflow-hidden shadow-lg h-[${itemHeight}px]`}
                >
                  <img
                    src={item.src}
                    alt={`Video production ${itemIndex + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Tombol navigasi */}
      <button
        onClick={() => swiperRef.current.swiper.slidePrev()}
        className="absolute top-1/2 left-4 -translate-y-1/2 p-2 rounded-full text-white z-10 pl-8"
      >
        <ChevronLeftIcon className="w-6 h-6" />
      </button>
      <button
        onClick={() => swiperRef.current.swiper.slideNext()}
        className="absolute top-1/2 right-4 -translate-y-1/2 p-2 rounded-full text-white z-10 pr-8"
      >
        <ChevronRightIcon className="w-6 h-6" />
      </button>
    </div>
  );


  case 'DESIGN CONTENT':
  return (
    <div className="relative overflow-hidden">
      <Swiper
        ref={swiperRef}
        slidesPerView={1}
        navigation={false}
        modules={[Navigation]}
        loop={true}
        className={`h-[${swiperHeight}px]`}
      >
        {designContentSlides.map((slideContent, slideIndex) => (
          <SwiperSlide key={slideIndex}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-8 h-full max-w-4xl mx-auto">
              {slideContent.map((item, itemIndex) => (
                <div
                  key={itemIndex}
                  className={`bg-white rounded-lg overflow-hidden shadow-lg h-[${itemHeight}px]`}
                >
                  <img
                    src={item.src}
                    alt={`Design content ${itemIndex + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Tombol navigasi */}
      <button
        onClick={() => swiperRef.current.swiper.slidePrev()}
        className="absolute top-1/2 left-4 -translate-y-1/2 p-2 rounded-full text-white z-10 pl-8"
      >
        <ChevronLeftIcon className="w-6 h-6" />
      </button>
      <button
        onClick={() => swiperRef.current.swiper.slideNext()}
        className="absolute top-1/2 right-4 -translate-y-1/2 p-2 rounded-full text-white z-10 pr-8"
      >
        <ChevronRightIcon className="w-6 h-6" />
      </button>
    </div>
  );
  case 'PHOTO CONTENT':
  return (
    <div className="relative overflow-hidden">
      <Swiper
        ref={swiperRef}
        slidesPerView={1}
        navigation={false}
        modules={[Navigation]}
        loop={true}
        className={`h-[${swiperHeight}px]`}
      >
        {photoContentSlides.map((slideContent, slideIndex) => (
          <SwiperSlide key={slideIndex}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-8 h-full max-w-4xl mx-auto">
              {slideContent.map((item, itemIndex) => (
                <div
                  key={itemIndex}
                  className={`bg-white rounded-lg overflow-hidden shadow-lg h-[${itemHeight}px]`}
                >
                  <img
                    src={item.src}
                    alt={`Photo content ${itemIndex + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Tombol navigasi */}
      <button
        onClick={() => swiperRef.current.swiper.slidePrev()}
        className="absolute top-1/2 left-4 -translate-y-1/2 p-2 rounded-full text-white z-10 pl-8"
      >
        <ChevronLeftIcon className="w-6 h-6" />
      </button>
      <button
        onClick={() => swiperRef.current.swiper.slideNext()}
        className="absolute top-1/2 right-4 -translate-y-1/2 p-2 rounded-full text-white z-10 pr-8"
      >
        <ChevronRightIcon className="w-6 h-6" />
      </button>
    </div>
  );
  case 'LOGO DESIGN CONCEPT':
  return (
    <div className="relative overflow-hidden">
      <Swiper
        ref={swiperRef}
        slidesPerView={1}
        navigation={false}
        modules={[Navigation]}
        loop={true}
        className={`h-[${swiperHeight}px]`}
      >
        {logoDesignConceptSlides.map((slideContent, slideIndex) => (
          <SwiperSlide key={slideIndex}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-8 h-full max-w-4xl mx-auto">
              {slideContent.map((item, itemIndex) => (
                <div
                  key={itemIndex}
                  className={`bg-white rounded-lg overflow-hidden shadow-lg h-[${itemHeight}px]`}
                >
                  <img
                    src={item.src}
                    alt={`Logo design ${itemIndex + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Tombol navigasi */}
      <button
        onClick={() => swiperRef.current.swiper.slidePrev()}
        className="absolute top-1/2 left-4 -translate-y-1/2 p-2 rounded-full text-white z-10 pl-8"
      >
        <ChevronLeftIcon className="w-6 h-6" />
      </button>
      <button
        onClick={() => swiperRef.current.swiper.slideNext()}
        className="absolute top-1/2 right-4 -translate-y-1/2 p-2 rounded-full text-white z-10 pr-8"
      >
        <ChevronRightIcon className="w-6 h-6" />
      </button>
    </div>
  );
  case 'BRAND IDENTITY':
  return (
    <div className="relative overflow-hidden">
      <Swiper
        ref={swiperRef}
        slidesPerView={1}
        navigation={false}
        modules={[Navigation]}
        loop={true}
        className={`h-[${swiperHeight}px]`}
      >
        {brandIdentitySlides.map((slideContent, slideIndex) => (
          <SwiperSlide key={slideIndex}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-8 h-full max-w-4xl mx-auto">
              {slideContent.map((item, itemIndex) => (
                <div
                  key={itemIndex}
                  className={`bg-white rounded-lg overflow-hidden shadow-lg h-[${itemHeight}px]`}
                >
                  <img
                    src={item.src}
                    alt={`Brand identity ${itemIndex + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Tombol navigasi */}
      <button
        onClick={() => swiperRef.current.swiper.slidePrev()}
        className="absolute top-1/2 left-4 -translate-y-1/2 p-2 rounded-full text-white z-10 pl-8"
      >
        <ChevronLeftIcon className="w-6 h-6" />
      </button>
      <button
        onClick={() => swiperRef.current.swiper.slideNext()}
        className="absolute top-1/2 right-4 -translate-y-1/2 p-2 rounded-full text-white z-10 pr-8"
      >
        <ChevronRightIcon className="w-6 h-6" />
      </button>
    </div>
  );
  case 'DRONE IMAGE':
  return (
    <div className="relative overflow-hidden">
      <Swiper
        ref={swiperRef}
        slidesPerView={1}
        navigation={false}
        modules={[Navigation]}
        loop={true}
        className={`h-[${swiperHeight}px]`}
      >
        {droneImageSlides.map((slideContent, slideIndex) => (
          <SwiperSlide key={slideIndex}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-8 h-full max-w-4xl mx-auto">
              {slideContent.map((item, itemIndex) => (
                <div
                  key={itemIndex}
                  className={`bg-white rounded-lg overflow-hidden shadow-lg h-[${itemHeight}px]`}
                >
                  <img
                    src={item.src}
                    alt={`Drone image ${itemIndex + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Tombol navigasi */}
      <button
        onClick={() => swiperRef.current.swiper.slidePrev()}
        className="absolute top-1/2 left-4 -translate-y-1/2 p-2 rounded-full text-white z-10 pl-8"
      >
        <ChevronLeftIcon className="w-6 h-6" />
      </button>
      <button
        onClick={() => swiperRef.current.swiper.slideNext()}
        className="absolute top-1/2 right-4 -translate-y-1/2 p-2 rounded-full text-white z-10 pr-8"
      >
        <ChevronRightIcon className="w-6 h-6" />
      </button>
    </div>
  );
  case 'TRAINING':
  return (
    <div className="relative overflow-hidden">
      <Swiper
        ref={swiperRef}
        slidesPerView={1}
        navigation={false}
        modules={[Navigation]}
        loop={true}
        className={`h-[${swiperHeight}px]`}
      >
        {trainingSlides.map((slideContent, slideIndex) => (
          <SwiperSlide key={slideIndex}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-8 h-full max-w-4xl mx-auto">
              {slideContent.map((item, itemIndex) => (
                <div
                  key={itemIndex}
                  className={`bg-white rounded-lg overflow-hidden shadow-lg h-[${itemHeight}px]`}
                >
                  <img
                    src={item.src}
                    alt={`Training ${itemIndex + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Tombol navigasi */}
      <button
        onClick={() => swiperRef.current.swiper.slidePrev()}
        className="absolute top-1/2 left-4 -translate-y-1/2 p-2 rounded-full text-white z-10 pl-8"
      >
        <ChevronLeftIcon className="w-6 h-6" />
      </button>
      <button
        onClick={() => swiperRef.current.swiper.slideNext()}
        className="absolute top-1/2 right-4 -translate-y-1/2 p-2 rounded-full text-white z-10 pr-8"
      >
        <ChevronRightIcon className="w-6 h-6" />
      </button>
    </div>
  );
  case 'COMMERCIAL PHOTOGRAPHY':
  return (
    <div className="relative overflow-hidden">
      <Swiper
        ref={swiperRef}
        slidesPerView={1}
        navigation={false}
        modules={[Navigation]}
        loop={true}
        className={`h-[${swiperHeight}px]`}
      >
        {commercialPhotographySlides.map((slideContent, slideIndex) => (
          <SwiperSlide key={slideIndex}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-8 h-full max-w-4xl mx-auto">
              {slideContent.map((item, itemIndex) => (
                <div
                  key={itemIndex}
                  className={`bg-white rounded-lg overflow-hidden shadow-lg h-[${itemHeight}px]`}
                >
                  <img
                    src={item.src}
                    alt={`Commercial photography ${itemIndex + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Tombol navigasi */}
      <button
        onClick={() => swiperRef.current.swiper.slidePrev()}
        className="absolute top-1/2 left-4 -translate-y-1/2 p-2 rounded-full text-white z-10 pl-8"
      >
        <ChevronLeftIcon className="w-6 h-6" />
      </button>
      <button
        onClick={() => swiperRef.current.swiper.slideNext()}
        className="absolute top-1/2 right-4 -translate-y-1/2 p-2 rounded-full text-white z-10 pr-8"
      >
        <ChevronRightIcon className="w-6 h-6" />
      </button>
    </div>
  );








      default:
        return null;
    }
  };

  return (
    <div className="bg-red-800 text-white p-8 min-h-screen">
      <h1 className="text-4xl font-bold ml-4 mt-6">OUR WORKS GALLERY</h1>
      
      <nav className="flex flex-wrap gap-1 mb-6 mt-4 text-gray-300 items-start">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`
              px-2 py-2 mx-auto text-sm font-medium rounded-[20px] text-left leading-tight 
              ${activeTab === tab
                ? 'border border-white text-white'
                : 'hover:text-white'
              }
            `}
          >
            {tab === 'LOGO DESIGN CONCEPT' ? (
              <>
                <span className="block">LOGO DESIGN</span>
                <span className="block">CONCEPT</span>
              </>
            ) : tab === 'TRAINING' ? (
              <span className="block">TRAINING</span>
            ) : (
              tab.split(' ').map((word, index) => (
                <span key={index} className="block">{word}</span>
              ))
            )}
          </button>
        ))}
      </nav>

      <div className="mt-8">
        {renderContent()}
      </div>
    </div>
  );
};

export default OurWorksGallery;