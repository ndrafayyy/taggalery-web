import React from 'react'
import LogoSlider from '../components/LogoSlider'

const Home = () => {
  return (
    // buat ganti min-h-screen w-full max-w-[1440px] h-[741px] mx-auto
    <div>
    <div className=' text-white min-h-screen mx-auto pt-40 px-10 'style={{ backgroundImage: "url('/assets/bg-page/bg-1-home.png')",backgroundPosition: "35% 100%" }}>
        {/* Hero Section*/}
        <div className='m-32 mt-1'>
            <h1 className='text-[48px] font-bold leading-tight'>
                <span className='highlight-bg relative z-0 inline-block'>Creative Digital</span> Agency with Strategic <br></br> Thinking & Stunning design
            </h1>
            <p className='ml-1 mt-1.5 text-[24px]'> PT TAGGALLERY CREATIVE GROUP</p>
            <div className='flex gap-4 -mt-2 mb-23'>
                {/* button */}
            <button></button>
            <div className='button1 text-base bg-red-300  px-4 p-1 rounded-2xl mt-12 w-fit'>
                Get Started Now
            </div>
            <div className='button2 text-sm bg-red-300 px-4 w-fit p-1 rounded-2xl mt-12'>
                About us
            </div>
            </div>
            {/* Trusted by */}
            {/* Trusted by */}
<div className='flex items-center gap-2'>
    {/* Kolom Logo */}
    <div className="flex items-center -space-x-2">
        <img
            src="/assets/photoshop.png"
            className="w-10 h-10 rounded-full border-1 border-black object-contain"
            alt="Logo Photoshop"
        />
        <img
            src="/assets/twitter.png"
            className="w-10 h-10 rounded-full border-1 border-black bg-white object-contain"
            alt="Logo Twitter"
        />
        <img
            src="/assets/whatsapp.png"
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
    {/* section 2 */}
    <div className='w-full max-w-[1440px] h-[843px] mx-auto bg-gradient-to-br from-[#4B0000] to-[#B30000] text-white'>
         <div className='max-w-6xl mx-auto min-h-[843px] flex items-center'>
            <div className='grid md:grid-cols-2 gap-12 items-start w-full'>
      
      {/* Kolom kiri */}
          <div className='text-white items-center max-w-lg text-left leading-relaxed mb-6 '>
                <h1 className='text-[48px] font-bold'>How can we help you</h1>
                <p className='mb-6 text-[24px]'>
                Taggallery hadir sebagai ruang kolaborasi bagi kamu untuk bertumbuh secara kreatif dan strategis di dunia digital.Kami membangun proses kerja terstruktur untuk menghasilkan karya yang berdampak dari branding, konten visual, hingga strategi sosial media yang relevan dengan perkembangan zaman.
                </p>
        <a href='#' className="inline-block text-white underline font-medium">See more</a>
        <i class="ri-arrow-right-line px-1"></i>
        </div>

      {/* Kolom kanan */}
      <div className="grid grid-cols-2 gap-6">
        <div>
          <img src="/assets/foto-HomePage/sosial.png" alt="" className="w-25 h-20 mb-2" />
          <h4 className="font-semibold">Sosial Media Management</h4>
          <p className="text-xl text-white/80">Kami kelola akun media sosial Anda...</p>
        </div>
        <div>
          <img src="/assets/foto-HomePage/video.png" alt="" className="w-25 h-20 mb-2" />
          <h4 className="font-semibold">Video Production</h4>
          <p className="text-xl text-white/80">Tim kreatif kami siap memproduksi video...</p>
        </div>
        <div>
          <img src="/assets/foto-HomePage/branding.png" alt="" className="w-25 h-22 mb-2" />
          <h4 className="font-semibold">Selebgram Management</h4>
          <p className="text-xl text-white/80">Kami menjembatani kolaborasi untuk jangkauan...</p>
        </div>
        <div>
          <img src="/assets/foto-HomePage/video.png" alt="" className="w-25 h-20 mb-2" />
          <h4 className="font-semibold">Branding Strategy</h4>
          <p className="text-xl text-white/80">Kami bantu rumuskan identitas brand...</p>
        </div>
      </div>

    </div>
  </div>
  {/* layanan */}
</div>
        <div className='w-full max-w-[1440px] h-[843px] mx-auto bg-gradient-to-br from-[#4B0000] to-[#B30000] text-white'>
            <div className='max-w-6xl mx-auto min-h-[843px] flex items-center'>
                <div className='grid md:grid-cols-2 gap-12 items-start w-full'>
                    <img src='assets/foto-HomePage/layanan.png' className='w-[681px] h-[436px] ml-4'/>
                        <div>
                            <div className='font-bold leading-tight'>
                                <h1 className='text-[48px]'>
                                LAYANAN KONSULTASI TANPA BATAS,
                                </h1>
                                <h1 className='text-[48px]'>
                                    GRATIS UNTUK ANDA
                                </h1>
                            </div>
                            
                            <p className='text-[24px] mt-10'>
                                Mulai, ulang, atau kembangkan ide Anda — kami di sini untuk membantu. Dapatkan konsultasi profesional tanpa batas dan tanpa biaya, kapan pun Anda butuh.
                            </p>
                            <div className='button1 text-base bg-red-300  px-4 p-1 rounded-2xl mt-10 w-fit'>Get Started</div>
                         </div>
                </div>
            </div>
        </div>
        {/* section 3 */}
        <div className='w-full max-w-[1440px] h-[843px] mx-auto bg-gradient-to-br from-[#4B0000] to-[#B30000] text-white text-center flex flex-col items-center'>
            <div>
                <h1 className='mt-40 text-2xl font-bold'>
                    BRANDS GROW WITH TAGGALLERY – YOUR PARTNER IN CREATIVE DIGITAL SOLUTIONS
                </h1>
                < LogoSlider />
            </div>
        </div>
        {/* sesction 4 */}
        <div className='w-full max-w-[1440px] h-[643px] mx-auto text-white  flex flex-col items-center'style={{ backgroundImage: "url('/assets/bg-page/bg-1-home.png')" }}>
            <div className='items-center justify-center mx-18 my-auto mt-56'>
                <div className='mb-8'>
                <h1 className='text-5xl font-bold mb-1'>
                    Mulai Kolaborasi Kreatifmu dengan Taggallery
                </h1>
                <div className='bg-white h-1 w-150 ml-1'></div>
                </div>
                <q className='text-2xl'>
                    Wujudkan karya digital terbaikmu bersama Taggallery. Berkolaborasi, berkarya, dan bertumbuh<br/> di tengah dunia kreatif yang terus berkembang!
                </q>
                <div className='button1 text-[18px] bg-red-300  p-2 rounded-2xl mt-8 w-fit'>Tanya Sekarang</div>
            </div>
        </div>
        {/* sesction 4 */}
        
    </div>
    
    
  )
}

export default Home