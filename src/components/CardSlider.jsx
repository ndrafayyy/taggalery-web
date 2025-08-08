import React, { useState } from 'react';

const cards = [
  {
    title: 'Sosial Media Management',
    img: '/images/sosmed.jpg',
    alt: 'Sosial Media Management',
  },
  {
    title: 'Commercial Photography',
    img: '/images/photography.jpg',
    alt: 'Commercial Photography',
  },
  {
    title: 'Company Profile',
    img: '/images/company.jpg',
    alt: 'Company Profile',
  },
  {
    title: 'Google Maps Management',
    img: '/images/maps.jpg',
    alt: 'Google Maps Management',
  },
  {
    title: 'Video Production',
    img: '/images/video.jpg',
    alt: 'Video Production',
  },
  {
    title: 'Selebgram Management',
    img: '/images/selebgram.jpg',
    alt: 'Selebgram Management',
  },
  {
    title: 'Sosial Media Management',
    img: '/images/sosmed.jpg',
    alt: 'Sosial Media Management',
  },
  {
    title: 'Commercial Photography',
    img: '/images/photography.jpg',
    alt: 'Commercial Photography',
  },
  {
    title: 'Company Profile',
    img: '/images/company.jpg',
    alt: 'Company Profile',
  },
  {
    title: 'Google Maps Management',
    img: '/images/maps.jpg',
    alt: 'Google Maps Management',
  },
  {
    title: 'Video Production',
    img: '/images/video.jpg',
    alt: 'Video Production',
  },
  {
    title: 'Selebgram Management',
    img: '/images/selebgram.jpg',
    alt: 'Selebgram Management',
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
    <div className="w-full flex flex-col items-center mt-10">
      {/* <h2 className="text-xl font-bold mb-6">TAGGALLERY'S SERVICES</h2> */}
      <div className="relative w-[700px]">
        <div className="grid grid-cols-2 grid-rows-3 gap-6">
          {pages[page].map((card, idx) => (
            <div
              key={idx}
              className="bg-white/10 border border-white/30 rounded-lg overflow-hidden shadow-lg flex flex-col justify-end h-[170px] relative"
            >
              <img
                src={card.img}
                alt={card.alt}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://via.placeholder.com/300x170?text=Image+Not+Found';
                }}
              />
              <div className="absolute bottom-0 left-0 w-full bg-black/40 p-3">
                <span className="text-white font-semibold text-lg">{card.title}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Buttons */}
        {page === 0 && (
          <button
            onClick={handleNext}
            className="absolute right-[-40px] top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/60 text-black rounded-full p-2"
          >
            &#8594;
          </button>
        )}
        {page === pages.length - 1 && (
          <button
            onClick={handlePrev}
            className="absolute left-[-40px] top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/60 text-black rounded-full p-2"
          >
            &#8592;
          </button>
        )}

      </div>
    </div>
  );
};

export default CardSlider;