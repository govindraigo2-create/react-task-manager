import React, { useState, useEffect } from 'react'
import { IoMenuSharp } from "react-icons/io5";
import logo from '../assets/Rapido.svg'
import { Link } from 'react-router-dom'
export const Navbar = () => {

  const [open, setOpen] = useState('')

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 950) {
        setOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);


  return (
    <>
      <div className="hidden min-[1000px]:flex">
        <header className=" fixed top-0 left-0 w-full bg-white shadow-md z-50">
          <div className="max-w-[1100px] mx-auto flex justify-between items-center h-[80px]  px-4">
            <div>
              <img src={logo} alt="Rapido Logo" className='w-32' />
            </div>
            <div className='gap-8 flex'>
              <Link to="/">Home</Link>
              <Link to="/about">About Us</Link>
              <Link to="/safety">Safety</Link>
              <Link to="/careers">Careers</Link>
              <Link to="/blog">Blog</Link>
              <Link to="/press">Press</Link>
              <Link to="/contact">Contact Us</Link>
        

  <span className='text-white bg-black px-3 py-2 rounded-2xl'>Download App</span>

            </div>
          </div>
        </header>

      </div>

      <div className='min-[1000px]:hidden'>
        <button onClick={() => { setOpen(!open) }}>


          <div className=" fixed top-0 left-0 w-full bg-white shadow-md z-50">


            <div className="max-w-[900px] mx-auto flex justify-between items-center h-[80px]  px-4">



              <div><img src={logo} alt="Rapido Logo" className='w-20' />
              </div>


              <div className='flex gap-8'>
                <span>Download App</span>
                <IoMenuSharp size={30} />
              </div>


            </div>
          </div>
        </button>
      </div>

      {open && (
        <div className="absolute top-[80px] right-0 w-[250px] bg-white flex flex-col gap-4 p-4 shadow-lg">
          <Link to="/" onClick={() => setOpen(false)}>Home</Link>
          <Link to="/about" onClick={() => setOpen(false)}>About Us</Link>
          <Link to="/safety" onClick={() => setOpen(false)}>Safety</Link>
          <Link to="/careers" onClick={() => setOpen(false)}>Careers</Link>
          <Link to="/blog" onClick={() => setOpen(false)}>Blog</Link>
          <Link to="/press" onClick={() => setOpen(false)}>Press</Link>
          <Link to="/contact" onClick={() => setOpen(false)}>Contact Us</Link>
        </div>
      )}
    </>
  )
}