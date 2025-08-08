import React from 'react'
import CardSlider from '../components/CardSlider'

const Service = () => {
  return (
    <div className='w-full max-w-[1440px] h-[843px] mx-auto bg-gradient-to-br from-[#4B0000] to-[#B30000] text-white  flex flex-col items-center'>
            <div>
                <h1 className='mt-20 text-2xl font-bold left'>
                    TAGGALLERY SERVICE
                </h1>
                <CardSlider />
            </div>
        </div>
  )
}

export default Service