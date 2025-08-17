import React, { useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/solid';

const cards = [
  {
    title: 'Sosial Media Management',
    img: '/assets/photoshop.png',
    alt: 'Sosial Media Management',
    features: ['Social Media Strategy & Planning', 'Scheduling & Publishing', 'Social Media Ads Management'],
  },
  {
    title: 'Commercial Photography',
    img: '/images/photography.jpg',
    alt: 'Commercial Photography',
    features: ['Product Photography', 'Corporate Headshot', 'Fashion & Lifestyle Shoot'],
  },
  {
    title: 'Company Profile',
    img: '/images/company.jpg',
    alt: 'Company Profile',
    features: ['Profile Video', 'Brochure Design', 'Branding'],
  },
  {
    title: 'Google Maps Management',
    img: '/images/maps.jpg',
    alt: 'Google Maps Management',
    features: ['Verification', 'Listing Optimization', 'Review Management'],
  },
  {
    title: 'Video Production',
    img: '/images/video.jpg',
    alt: 'Video Production',
    features: ['Corporate Video', 'Advertisement', 'Event Highlights'],
  },
  {
    title: 'Selebgram Management',
    img: '/images/selebgram.jpg',
    alt: 'Selebgram Management',
    features: ['Campaign Strategy', 'Talent Booking', 'Performance Report'],
  },
  {
    title: 'Sosial Media Management',
    img: '/images/sosmed.jpg',
    alt: 'Sosial Media Management',
    features: ['Social Media Strategy & Planning', 'Scheduling & Publishing', 'Social Media Ads Management'],
  },
  {
    title: 'Commercial Photography',
    img: '/images/photography.jpg',
    alt: 'Commercial Photography',
    features: ['Product Photography', 'Corporate Headshot', 'Fashion & Lifestyle Shoot'],
  },
  {
    title: 'Company Profile',
    img: '/images/company.jpg',
    alt: 'Company Profile',
    features: ['Profile Video', 'Brochure Design', 'Branding'],
  },
  {
    title: 'Google Maps Management',
    img: '/images/maps.jpg',
    alt: 'Google Maps Management',
    features: ['Verification', 'Listing Optimization', 'Review Management'],
  },
  {
    title: 'Video Production',
    img: '/images/video.jpg',
    alt: 'Video Production',
    features: ['Corporate Video', 'Advertisement', 'Event Highlights'],
  },
  {
    title: 'Selebgram Management',
    img: '/images/selebgram.jpg',
    alt: 'Selebgram Management',
    features: ['Campaign Strategy', 'Talent Booking', 'Performance Report'],
  },
];

const chunkArray = (arr, size) =>
  Array.from({ length: Math.ceil(arr.length / size) }, (_, i) =>
    arr.slice(i * size, i * size + size)
  );

const CardSlider = () => {
  const [page, setPage] = useState(0);
  const pages = chunkArray(cards, 6);

  const handlePrev = () => setPage((p) => (p > 0 ? p - 1 : p));
  const handleNext = () => setPage((p) => (p < pages.length - 1 ? p + 1 : p));

  return (
    <div className="w-full flex flex-col items-center mt-10 ">
      <div className="relative w-[700px] ">
        <div className="grid grid-cols-2 grid-rows-3 gap-6 ">
          {pages[page].map((card, idx) => (
            <div
              key={idx}
              className="bg-transparent border border-white/30 rounded-lg overflow-hidden shadow-lg h-[200px] relative transition-transform duration-300 hover:scale-105 hover:shadow-xl p-2"
            >
              <div className="relative w-full h-full rounded-lg overflow-hidden">
                <img
                  src={card.img}
                  alt={card.alt}
                  className="w-full h-full absolute top-0 left-0 object-cover z-0"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://via.placeholder.com/300x170?text=Image+Not+Found';
                  }}
                />
                
                {/* Overlay teks berada di atas gambar, hanya di bagian bawah */}
                <div className="absolute bottom-0 left-0 w-full h-21 bg-black/40 py-0 z-10">
                  <span className="text-white font-semibold text-lg ml-2">{card.title}</span>
                  {/* Bagian checklist baru */}
                  <ul className="mt-0.5 space-y-1 ml-2">
                    {card.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-white text-sm leading-none">
                        <i className="ri-checkbox-fill text-white mr-2"></i>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Buttons */}
        {page < pages.length - 1 && (
          <button
            onClick={handleNext}
            className="absolute right-[-40px] top-1/2 -translate-y-1/2   text-white hover:text-gray-300 text-5xl -mr-12"
          >
            <i class="ri-arrow-right-s-line"></i>
          </button>
        )}
        {page > 0 && (
          <button
            onClick={handlePrev}
            className="absolute left-[-40px] top-1/2 -translate-y-1/2  text-white hover:text-gray-300 text-5xl -ml-12"
          >
            <i class="ri-arrow-left-s-line"></i>
          </button>
        )}

      </div>
    </div>
  );
};

export default CardSlider;