import React from 'react'
import { assets } from '../assets/assets_frontend/assets'
import { useNavigate } from 'react-router-dom'

const Banners = () => {
    const navigation = useNavigate()
  return (
    <div className='bg-primary flex rounded-lg px-6 sm:px-10 md:px-14 lg:px-12 my-20 md:mx-10'>
        {/* left side */}
        <div className='flex-1 py-8 sm:py-10 md:py-16 lg:py-24 lg:pl-5'>
            <div className='text-xl sm:text-2xl md:text-3xl lg:text-5xl font-bold text-white'>
                <p>Book Appointment</p>
                <p className='mt-4 font-medium'>with 100+ Trusted Doctors</p>
            </div>
            <div>
                <button onClick={()=>{navigation(`/login`);scrollTo(0,0)}} className='bg-blue-50 px-6 rounded-full mt-6 py-2 hover:scale-103 transition-all cursor-pointer '><a href="">Create Account</a></button>
            </div>
        </div>
        {/* right side */}
        <div className='hidden md:block md:w-1/2 lg:w-[370px] relative'>
            <img className='w-full absolute bottom-0 right-0 max-w-md' src={assets.appointment_img} alt="" />
        </div>
    </div>
  )
}

export default Banners