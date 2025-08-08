import React from 'react'

const Articles = () => {
  return (
   <div className='w-full max-w-[1440px] max-h-234 mx-auto bg-gradient-to-br from-[#7e0d0d] text-white flex flex-col justify-center p-8 md:p-0'>
  <div className='bg-[rgba(94,1,0,1)] p-10 rounded-t-[130px] lg:flex mt-30 '>
    {/* Left Section */}
    <div className="lg:w-1/2 flex flex-col justify-center ml-12 mb-10 lg:mb-0">
      <h2 className="text-5xl md:text-5xl font-bold mb-4 text-white">
        Fresh Updates <br className="hidden md:inline" />from Taggallery
      </h2>
      <div className="w-100 h-1 bg-white mb-6"></div>
      <p className="text-lg mb-8 max-w-md text-gray-200">
        Dapatkan informasi terbaru,<br/> cerita inspiratif, dan insight<br/> menarik dari dunia kreatif<br/>Taggallery.
      </p>
      <a
        href="#"
        className="bg-[#B30000] text-white font-semibold py-3 px-6 rounded-full inline-block transition duration-300 hover:bg-[#8B0000] w-fit"
      >
        Lihat Selengkapnya
      </a>
    </div>

    {/* Right Section */}
    <div className="lg:w-1/2 mt-8 lg:mt-0 lg:-ml-18 space-y-3">
      {/* Article Card 1 */}
      <div className="flex space-x-4 items-start">
        <img
          src="/assets/foto-ArticlesPage/foto-1.png"
          alt="Article Image 1"
          className="w-58 h-34 object-cover rounded-lg flex-shrink-0"
        />
        <div className="flex-1">
          <h3 className="text-2xl font-semibold text-white">Lorem ipsum dolor sit amet.</h3>
          <p className="text-lg mt-1 text-gray-300">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna.
          </p>
          <a href="#" className="text-sm mt-1 text-red-500 hover:text-white transition duration-300">Read More...</a>
        </div>
      </div>

      {/* Article Card 2 */}
      <div className="flex space-x-4 items-start">
        <img
          src="/assets/foto-ArticlesPage/foto-2.png"
          alt="Article Image 2"
          className="w-58 h-34 object-cover rounded-lg flex-shrink-0"
        />
        <div className="flex-1">
          <h3 className="text-2xl font-semibold text-white">Lorem ipsum dolor sit amet.</h3>
          <p className="text-lg mt-1 text-gray-300">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna.
          </p>
          <a href="#" className="text-sm mt-1 text-red-500 hover:text-white transition duration-300">Read More...</a>
        </div>
      </div>
      
      {/* Article Card 3 */}
      <div className="flex space-x-4 items-start">
        <img
          src="/assets/foto-ArticlesPage/foto-3.png"
          alt="Article Image 3"
          className="w-58 h-34 object-cover rounded-lg flex-shrink-0"
        />
        <div className="flex-1">
          <h3 className="text-2xl font-semibold text-white">Lorem ipsum dolor sit amet.</h3>
          <p className="text-lg mt-1 text-gray-300">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna.
          </p>
          <a href="#" className="text-sm mt-1 text-red-500 hover:text-white transition duration-300">Read More...</a>
        </div>
      </div>
    </div>
  </div>
</div>
  )
}

export default Articles