import React from 'react'

const Articles = () => {
  return (
    <div className='relative w-full max-w-[1440px] max-h-234 mx-auto bg-[#8a0000] text-white flex flex-col justify-center p-8 md:p-0 '>

      {/* Background Dekoratif */}
      <div className='overflow-hidden absolute top-0 right-0 w-full h-full z-[1]'>
        <img
          src="/assets/foto-ServicePage/bg-kanan-atas.png"
          alt="Elemen dekoratif kanan"
          className="absolute -top-1 -right-2 w-[300px] h-[480px] pointer-events-none"
        />
      </div>

      {/* Konten Utama */}
      <div className='relative bg-[rgba(94,1,0,1)] p-10 rounded-t-[130px] lg:flex mt-25 z-[2] '>
        
        {/* Left Section */}
<div className="lg:w-1/2 flex flex-col justify-center pb-26 ml-12 mb-10 lg:mb-0">
    <h2 className="text-5xl md:text-4xl font-bold mb-4 text-white">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
    </h2>
    <p className="text-xl mb-2 max-w-md text-gray-200">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
    </p>
    <div className='flex gap-2'>
        <div class="bg-red-400 rounded-full w-6 h-6 flex items-center justify-center border-2 border-black"><i class="ri-user-line text-black"></i></div>
        <h3 className='text-sm'>Taggallery</h3>
    </div>
    <h2 className="text-5xl md:text-2xl font-bold mb-4 mt-4 text-white">
        Lorem ipsum dolor sit amet, consectetur<br/>adipiscing elit.
    </h2>
    <p className="text-xl mb-2 max-w-md text-gray-200">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
    </p>
</div>

{/* Right Section */}
<div className="lg:w-1/2 mt-8 lg:mt-0 lg:-ml-18 justify-center items-center">
    <h1 className='text-right mb-2 font-semibold'>Aug,10 2025</h1>
    <img
        src="/assets/foto-ArticlesPage/foto-blog.png"
        alt="Main Image"
        className="w-full h-105 object-cover rounded-lg"
    />
</div>

      </div>
    </div>
  )
}

export default Articles
