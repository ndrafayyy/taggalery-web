import React from 'react'

// yang bener
const Footer = () => {
  return (
    <div className='flex flex-col items-center bg-[rgba(95,1,0,1)] text-white'>
        <div className='taggallery text-3xl font-bold'>TAGGALLERY</div>
        <div className='logo'>
            <img src="/assets/logoTaggallery.png" alt="Logo Taggallery" />
        </div>
        <div className='tentang flex gap-8 text-xl'>
            < a href='#'>Tentang Kami </a>
            < a href='#'>Hubungi Kami </a>
            < a href='#'>Layanan Kami </a>
        </div>
        <div className='logo flex gap-6'>
            <a href='#'>
                <i className='ri-whatsapp-line ri-2x'></i>
            </a>
            <a href='#'>
                <i className='ri-youtube-line ri-2x'></i>
            </a>
            <a href='#'>
                <i className='ri-instagram-line ri-2x'></i>
            </a>
            <a href='#'>
                <i className='ri-tiktok-line ri-2x'></i>
            </a>
        </div>
        <div className='mb-1'>
            <p><i className='ri-copyright-line ri-1x text-lg'></i>2025 TAGGALLERY, Inc. All rights reserved</p>
        </div>
    </div>
  )
}

export default Footer