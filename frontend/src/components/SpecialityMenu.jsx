import React from 'react'
import { specialityData } from '../assets/assets_frontend/assets'
import { Link } from 'react-router-dom';

const SpecialityMenu = () => {
  // Scroll to top handler
  const handleScrollTop = () => {
    window.scrollTo(0, 0);
  };

  return (
    <div className='flex flex-col items-center gap-4 py-6 text-gray-600' id='speciality'>
      <h1 className='text-3xl font-medium'>
        Find By Speciality
      </h1>
      <p className='sm:w-1/3 text-center text-sm'>
        Simply browse through our list of trusted doctors</p>
      <div className='flex gap-4 pt-6 w-full sm:justify-center overflow-scroll'>
        {specialityData.map((items, index) => (
          <Link
            key={index}
            to={`/doctors/${items.speciality}`}
            onClick={handleScrollTop} 
            className='flex flex-col items-center text-xs cursor-pointer shrink-0 hover:-translate-y-2.5 transition-all duration-300'
          >
            <img className='w-18 sm:w-24 mb-3' src={items.image} alt="" />
            <p>{items.speciality}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default SpecialityMenu
