import React from 'react'

const Contact = () => {
  return (
    <div className='w-full max-w-[1440px] h-[643px] mx-auto bg-gradient-to-br from-[#4B0000] to-[#B30000] text-white '>
      <div className='flex'>
        {/* section kiri */}
        <div className='kiri mx-35 pt-28 '>
          <a href='#'>
                <i className='ri-whatsapp-line ri-2x'></i>
            </a>
          <h1>Live chat with us</h1>
          <div className='p-4 w-50 -mx-4'>
            <p className='bg-red-300 text-white  py-1 px-2 text-center rounded-full  text-xs'>Chat now</p>
          </div>
          <a href='#'>
                <i className='ri-mail-line ri-2x'></i>
            </a>
          <h1>Live chat with us</h1>
          <div className='p-4 w-50 -mx-4'>
            <p className='bg-red-300 text-white py-1 px-2 text-center rounded-full  text-xs'>Send us an email</p>
          </div>
          <h1>Follow us on:</h1>
              <div className='flex items-center gap-2'>
                  <a href='#'>
                        <i className='ri-instagram-line ri-2x'></i>
                  </a>
                  <p>@taggallery</p>
              </div>
              <div className='flex items-center gap-2'>
                  <a href='#'>
                        <i className='ri-youtube-line ri-2x'></i>
                  </a>
                  <p>@taggallery</p>
              </div>
              <div className='flex items-center gap-2'>
                  <a href='#'>
                        <i className='ri-tiktok-line ri-2x'></i>
                  </a>
                  <p>@taggallery</p>
              </div>
        </div>
        {/* section kanan */}
        <div className=''>
          <div className='text-white relative '>
            <img src='/assets/foto-ContactPage/foto-bgC.png'className='pt-30 w-[1592px] h-[530px] brightness-30'alt='foto bg'></img>
            <div className='absolute top-1/4 left-8 text-white pt-26'>
              <h1 className='text-5xl font-semibold pb-6'>Get in touch</h1>
              <div className='bg-white h-0.5 w-112 ml-0.5'></div>
              <p className='text-2xl pt-8'>
                Jangan sungkan untuk menghubungi kami kapan saja.<br /> Anda bisa berkonsultasi gratis dengan tim ahli kami yang siap<br /> membantu anda
              </p>
            </div>
          </div>
        </div>
        {/* section kanan */}
      </div>
    </div>
  )
}

export default Contact