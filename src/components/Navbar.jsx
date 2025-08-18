import React, { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'

const Navbar = () => {
  const [show, setShow] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY) {
        // scroll ke bawah → hide
        setShow(false)
      } else {
        // scroll ke atas → show
        setShow(true)
      }
      setLastScrollY(window.scrollY)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [lastScrollY])

  return (
    <div
      className={`w-full fixed top-0 left-0 z-50 bg-[rgba(144,0,22,0.8)] py-0 shadow-md justify-between transition-transform duration-300 ${
        show ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className='flex items-center mx-12'>
        {/* logo section */}
        <div className='flex items-center'>
          <Link to={'/'} className='flex items-center gap-2'>
            <img
              src="/assets/logoTaggallery.png"
              alt='Logo Perusahaan'
              className='w-[75px] h-[50px] top-0 left-[59px] object-cover'
            />
            <span className="text-white font-bold text-xl tracking-wide">
              TAGGALLERY
            </span>
          </Link>
        </div>

        {/* menu section */}
        <nav className=''>
          <ul className='ml-130 flex gap-8 items-center text-[16px] font-semibold text-white'>
            <NavLink to={'/'} className={({isActive}) => `${isActive ? "border-b-3 transition-all " : "text-white"} cursor-pointer`}><li>Home</li></NavLink>
            <NavLink to={'/profile'} className={({isActive}) => `${isActive ? "border-b-3 transition-all " : "text-white"} cursor-pointer`}><li>Profile</li></NavLink>
            <NavLink to={'/service'} className={({isActive}) => `${isActive ? "border-b-3 transition-all " : "text-white"} cursor-pointer`}><li>Services</li></NavLink>
            <NavLink to={'/gallery'} className={({isActive}) => `${isActive ? "border-b-3 transition-all " : "text-white"} cursor-pointer`}><li>Gallery</li></NavLink>
            <NavLink to={'/articles'} className={({isActive}) => `${isActive ? "border-b-3 transition-all " : "text-white"} cursor-pointer`}><li>Articles</li></NavLink>
            <NavLink to={'/contact'} className={({isActive}) => `${isActive ? "border-b-3 transition-all " : "text-white"} cursor-pointer`}><li>Contact</li></NavLink>
          </ul>
        </nav>
      </div>
    </div>
  )
}

export default Navbar
