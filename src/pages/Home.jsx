import React from 'react'
import LogoSlider from '../components/LogoSlider'

const Home = () => {
  return (
    // buat ganti min-h-screen w-full max-w-[1440px] h-[741px] mx-auto
    <div>
    <div className=' text-white min-h-screen bg-cover bg-center mx-auto pt-26 px-10 'style={{ backgroundImage: "url('/assets/bg-page/bg-3-home.png')" }}>
        {/* Hero Section*/}
        <div className='ml-86 mt-1'>
            <h1 className='text-[48px] font-bold leading-tight'>
                <span className=''>Creative Digital</span> Agency <br /> with Strategic  Thinking & <br></br> Stunning design
            </h1>
            <p className='ml-1 mt-1.5 text-[24px]'> PT TAGGALLERY CREATIVE GROUP</p>
            <div className='flex gap-2 -mt-2 mb-23 relative'>
                {/* button */}
            <button></button>
            <div className='button1 text-base bg-[#D31313] hover:bg-[#980505] px-4 p-1 rounded-2xl mt-12 w-fit'>
                Get Started Now
            </div>
            <div className='button2 text-sm bg-[#bd7d71] hover:bg-[#977069] px-8 w-fit p-1 rounded-2xl mt-12 translate-x-10'>
                About us
            </div>
            </div>
            {/* Trusted by */}
            {/* Trusted by */}
            <div className='flex items-center gap-2 pb-20 -translate-y-6'>
                {/* Kolom Logo */}
                <div className="flex items-center -space-x-5">
                    <img
                        src="/assets/foto-HomePage/logo-mitsubishi.jpg"
                        className="w-10 h-10 rounded-full border-1 border-black object-contain"
                        alt="Logo Photoshop"
                    />
                    <img
                        src="/assets/foto-HomePage/logo-djp.jpg"
                        className="w-10 h-10 rounded-full border-1 border-black bg-white object-contain"
                        alt="Logo Twitter"
                    />
                    <img
                        src="/assets/foto-HomePage/logo-telkom.webp"
                        className="w-10 h-10 rounded-full border-1 border-black bg-white object-contain"
                        alt="Logo Whatsapp"
                    />
                </div>

                {/* Garis Pemisah */}
                <div className='h-17 w-px bg-white'></div>

                {/* Kolom Teks */}
                <div className='text-md'>
                    <p>Trusted by</p>
                    <p className='text-2xl font-bold'>500++</p>
                    <p>Brands Across Indonesia</p>
                </div>
            </div>
         </div>
    </div>

    {/* layanan */}
       <div className='text-white w-full bg-cover bg-center' style={{ backgroundImage: "url('/assets/bg-page/bg-4-home.png')" }}>
    <div className='max-w-6xl mx-auto min-h-screen flex items-center px-4 sm:px-6 lg:px-8 py-20'>
        {/* PERUBAHAN ADA DI BARIS INI: items-center diubah menjadi items-start */}
        <div className='grid md:grid-cols-2 gap-10 items-start w-full'>
            
            {/* Kolom Gambar (Kiri) */}
            <div className='w-full'>
                <img 
                    src='assets/foto-HomePage/layanan.png' 
                    alt='Consultation Service'
                    className='w-full relative bottom-4  h-90 object-cover rounded-xl shadow-lg ml-4'
                />
            </div>
            
            {/* Kolom Teks (Kanan) */}
            <div className='flex flex-col justify-center relative bottom-8'>
                <h1 className='text-4xl md:text-5xl font-bold leading-tight'>
                    Unlimited<br />Consultation Service,<br />Free for You
                </h1>
                
                <p className='text-lg md:text-xl mt-6'>
                    Mulai, ulang, atau kembangkan ide Anda <br />— kami di sini untuk membantu.<br/>Dapatkan konsultasi profesional tanpa<br />batas dan tanpa biaya, kapan pun Anda butuh.
                </p>
                
                <div className='mt-8'>
                    <a 
                        href="#" 
                        className='inline-block bg-[#D31313] hover:bg-[#980505] text-white  px-6 p-1 text-base rounded-2xl w-fit transition duration-300 ease-in-out'
                    >
                        Get Started
                    </a>
                   
                </div>
            </div>
            {/* Kolom Teks (Kanan) */}

        </div>
    </div>
</div>
{/* artikel */}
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
          <h2 className="text-5xl md:text-5xl font-bold mb-4 text-white">
            Fresh Updates <br className="hidden md:inline" />from Taggallery
          </h2>
          <div className="w-100 h-1 bg-white mb-6"></div>
          <p className="text-lg mb-8 max-w-md text-gray-200">
            Dapatkan informasi terbaru,<br/> cerita inspiratif, dan insight<br/> menarik dari dunia kreatif<br/>Taggallery.
          </p>
          <a
            href="#"
            className="button1 text-base bg-[#D31313] hover:bg-[#980505] px-8 p-1 rounded-2xl  w-fit"
          >
            See more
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
              <a href="#" className="text-sm mt-1 text-white hover:text-zinc-400 transition duration-300">Read More...</a>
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
              <a href="#" className="text-sm mt-1 text-white hover:text-zinc-400 transition duration-300">Read More...</a>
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
              <a href="#" className="text-sm mt-1 text-white hover:text-zinc-400 transition duration-300">Read More...</a>
            </div>
          </div>
        </div>

      </div>
    </div>
    {/* artikel */}
{/* section 4 */}
<div className='relative w-full max-w-[1440px] mx-auto bg-[#8a0000] text-white flex flex-col justify-center p-8 md:p-0'>
  {/* Background Dekoratif */}
  <div className='overflow-hidden absolute top-0 right-0 w-full h-full z-[1]'>
    <img
      src="/assets/foto-ServicePage/bg-kanan-atas.png"
      alt="Elemen dekoratif kanan"
      className="absolute -top-1 -right-2 w-[300px] h-[480px] pointer-events-none"
    />
  </div>

  {/* Konten */}
  <div></div>
  <div className='h-150 relative bg-[rgba(94,1,0,1)] p-10 rounded-t-[130px] flex flex-col items-center z-[2] mt-26'>
    <h1 className='-mt-20 text-2xl font-bold text-center'>
      BRANDS GROW WITH TAGGALLERY – YOUR PARTNER IN CREATIVE DIGITAL SOLUTIONS
    </h1>
    <div className='mt-6 w-full'>
      <LogoSlider />
    </div>
  </div>
</div>
{/* section 4 */}

        <div
            className="w-full h-screen text-white bg-cover bg-center"
            style={{ backgroundImage: "url('/assets/bg-page/bg-5-home.png')" }}
            >
            {/* Wrapper untuk mengatur posisi konten */}
            <div className="w-full max-w-[1200px] h-full mx-auto flex items-center px-4">
                
                {/* Blok Konten Utama */}
                {/* PERUBAHAN: Di sini, `max-w-2xl` diubah menjadi `max-w-4xl` agar lebih lebar */}
                <div className="max-w-4xl text-left ml-56">
                
                {/* Judul Utama (tanpa <br />) */}
                <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                    Start Your Creative Collaboration with Taggallery
                </h1>
                
                {/* Garis Pemisah */}
                <div className="bg-white h-[2px] w-full max-w-md my-8 mt-6"></div>
                
                {/* Kutipan / Deskripsi */}
                <p className="text-xl">
                    "Wujudkan karya digital terbaikmu bersama Taggallery.<br />Berkolaborasi,
                    berkarya, dan bertumbuh di tengah dunia<br />kreatif yang terus
                    berkembang!"
                </p>
                
                {/* Tombol Aksi */}
                <button className="bg-[#FF0000] hover:bg-red-700 transition-colors duration-300 text-white  px-12 p-1 text-base rounded-2xl mt-8">
                    Ask Now
                </button>

                </div>
            </div>
        </div>
        {/* sesction 4 */}
        
    </div>
    
  )
}

export default Home

// section 2
//     {/* section 2 */}
    {/*  */}
