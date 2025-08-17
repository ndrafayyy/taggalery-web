import React from 'react'
import { Link, NavLink } from 'react-router-dom'



const Navbar = () => {
  return (
    <div className='w-full fixed top-0 left-0 z-50 bg-[rgba(144,0,22,0.8)] py-2 shadow-md justify-between'>
        <div className='flex  items-center'>
            {/* logo section */}
            <div className='-ml-8'>
                <Link to={'/'}>
                   <img src="/assets/logoTaggallery.png" alt='Logo Perusahaan' className='absolute w-[75px] h-[50px] top-0 left-[59px] object-cover'/>
                </Link>
            </div>
            {/* menu section */}
            <div>
                
            </div>
            <nav className=''>
                <ul className='ml-190 flex gap-7 items-center text-[16px] font-semibold text-white'>
                    <NavLink to={'/'}className={({isActive}) => `${isActive ? "border-b-3 transition-all ": "text-black"}cursor-pointer`}><li>Home</li></NavLink>
                    <NavLink to={'/profile'}className={({isActive}) => `${isActive ? "border-b-3 transition-all ": "text-black"}cursor-pointer`}><li>Profile</li></NavLink>
                    <NavLink to={'/service'}className={({isActive}) => `${isActive ? "border-b-3 transition-all ": "text-black"}cursor-pointer`}><li>Services</li></NavLink>
                    <NavLink to={'/gallery'}className={({isActive}) => `${isActive ? "border-b-3 transition-all ": "text-black"}cursor-pointer`}><li>Gallery</li></NavLink>
                    <NavLink to={'/articles'}className={({isActive}) => `${isActive ? "border-b-3 transition-all ": "text-black"}cursor-pointer`}><li>Articles</li></NavLink>
                    <NavLink to={'/contact'}className={({isActive}) => `${isActive ? "border-b-3 transition-all ": "text-black"}cursor-pointer`}><li>Contact</li></NavLink>
                </ul>
            </nav>
        </div>
    </div>
  )
}

export default Navbar