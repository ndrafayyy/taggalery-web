import React from 'react'
import TeamSlider from '../components/TeamSlider'
import SliderTeam from '../components/SliderTeam'


const Profile = () => {
  return (
    <div>
      {/* section 1 */}
      <div className='w-full max-w-[1440px] h-[643px] mx-auto bg-gradient-to-br from-[#4B0000] to-[#B30000] text-white text-center'>
        <div className=' bg flex justify-center items-center h-full opacity-50'>
          <img src='assets/foto-ProfilPage/bg-top.png' alt='Gambar branding' />
        </div>
      </div>
      <div className='absolute top-1/2 right-16 md:right-30 -translate-y-1/2 text-left'>
          <h2 className='text-3xl sm:text-5xl text-white font-bold mb-2'>Get to Know</h2>
          <h2 className='text-3xl sm:text-5xl text-white font-bold mb-2'>Taggallery</h2>
          <div className='w-96 h-0.5 bg-white mt-8 ml-2'></div>
      </div>
      {/* sction 2 */}
      <div className='w-full max-w-[1440px] h-[643px] mx-auto bg-gradient-to-br from-[#4B0000] to-[#B30000] text-white flex flex-col justify-center p-8 md:p-0'>
          
          <div className='bg-[rgba(94,1,0,1)]  p-10 mx-auto h-full rounded-t-[130px] mt-24'>
          <div></div>
          <h2 className='text-center text-3xl md:text-4xl font-bold mb-8'>WHO WE ARE?</h2>

          <div className='flex flex-col md:flex-row gap-8 md:gap-12 items-center'>

    <div className='w-full md:w-1/2 flex justify-center md:justify-start'>
      <img 
        src='assets/foto-ProfilPage/foto-2.png' 
        alt='Dua orang sedang bekerja di depan laptop' 
        className='max-w-[400px] w-full h-auto rounded-xl' 
      />
    </div>

    <div className='w-full md:w-1/2 text-left'>
      <p className='mb-4'>
        Tanggallery adalah Creative Digital Agency yang telah hadir sejak 2021 untuk membantu brand berkembang lebih kreatif, strategis, dan berdampak. Kami percaya bahwa kolaborasi adalah kunci. Itulah mengapa kami menawarkan berbagai layanan mulai dari Digital Marketing hingga Content Creation, untuk menjawab kebutuhan komunikasi visual dan strategi digital yang relevan di era sekarang.
      </p>
      
      <p className='mb-4'>
        Kami juga hadir sebagai partner dalam pengembangan kompetensi SDM di bidang digital dan industri kreatif, melalui berbagai program pelatihan dan workshop interaktif. Dibangun oleh tim muda yang penuh ide dan energi, kami terdiri dari para videografer, fotografer, desainer, hingga digital marketer yang telah berpengalaman menangani berbagai proyek kreatif dan brand lokal hingga nasional.
      </p>
    </div>
  </div>
</div>
  </div>
    {/* MEET OUR CREATIVE TEAM */}
    <div className='w-full max-w-[1440px] h-[1343px] mx-auto bg-gradient-to-br from-[#4B0000] to-[#B30000] text-white text-center'>
      <div>
        <div className='text-white relative '>
            <img src='/assets/foto-ProfilPage/foto-3.png'className='pt-20 w-[1100px] h-[431px] brightness-30 mx-auto' alt='foto bg'></img>
            <div className='absolute top-4 left-88 text-white pt-26'>
              <h1 className='text-5xl font-semibold pb-6'>MEET OUR CREATIVE TEAM</h1>
            </div>
          </div>
      </div>
      {/* <TeamSlider /> */}
      <SliderTeam />
      
      
    </div>
    {/* Team Slider Component */}
    
    {/* MEET OUR CREATIVE TEAM */}
</div>
    
  )
}

export default Profile