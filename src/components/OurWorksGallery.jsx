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
        src: 'https://via.placeholder.com/600x400',
      },
      {
        type: 'image',
        src: 'https://via.placeholder.com/600x400',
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
        src: 'https://via.placeholder.com/600x400',
      },
      {
        type: 'image',
        src: 'https://via.placeholder.com/600x400',
      },
      {
        type: 'review',
        title: '"AWESOME SERVICE"',
        text: 'Sangat senang dengan hasilnya. Timnya sangat kreatif.',
        company: 'PT. MAJU BERSAMA',
      },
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
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-8 h-120 max-w-5xl mx-auto">
                    {slideContent.map((item, itemIndex) => {
                      if (item.type === 'review') {
                        return (
                          <div key={itemIndex} className={`bg-orange-500 text-white p-8 rounded-lg flex flex-col justify-center h-[${itemHeight}px]`}>
                            <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                            <p className="text-lg mb-4">{item.text}</p>
                            <div className="flex items-center space-x-2">
                              <div className="w-8 h-8 bg-white rounded-full"></div>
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
              className="absolute top-1/2 -left-10 -translate-y-1/2 p-2 rounded-full text-white z-10 pl-8"
            >
              <ChevronLeftIcon className="w-6 h-6" />
            </button>
            <button
              onClick={() => swiperRef.current.swiper.slideNext()}
              className="absolute top-1/2 -right-10 -translate-y-1/2 p-2 rounded-full text-white z-10 pr-8"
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
              loop={true} // Tambahkan properti ini
              className={`h-[${swiperHeight}px]`} 
            >
              {clientFeedbackSlides.map((slideContent, slideIndex) => (
                <SwiperSlide key={slideIndex}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-8 h-120 max-w-5xl mx-auto">
                    {slideContent.map((item, itemIndex) => {
                      if (item.type === 'review') {
                        return (
                          <div key={itemIndex} className={`bg-orange-500 text-white p-8 rounded-lg flex flex-col justify-center h-[${itemHeight}px]`}>
                            <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                            <p className="text-lg mb-4">{item.text}</p>
                            <div className="flex items-center space-x-2">
                              <div className="w-8 h-8 bg-white rounded-full"></div>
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
              className="absolute top-1/2 -left-10 -translate-y-1/2 p-2 rounded-full text-white z-10 pl-8"
            >
              <ChevronLeftIcon className="w-6 h-6" />
            </button>
            <button
              onClick={() => swiperRef.current.swiper.slideNext()}
              className="absolute top-1/2 -right-10 -translate-y-1/2 p-2 rounded-full text-white z-10 pr-8"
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
      <h1 className="text-4xl font-bold mb-8 pt-6">OUR WORKS GALLERY</h1>
      
      <nav className="flex flex-wrap gap-8 mb-8 text-gray-300 items-start">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`
              px-4 py-2 text-sm font-medium rounded-[20px] text-left leading-tight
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