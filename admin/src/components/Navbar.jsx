import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { AdminContext } from '../context/AdminContext'
import {useNavigate} from 'react-router-dom'
import { DoctorContext } from '../context/DoctorContext'

const Navbar = () => {

  const {aToken,setAToken} = useContext(AdminContext)
  const  {dToken, setDToken} = useContext(DoctorContext)
  const navigate = useNavigate()

  const logout = ()=>{
    navigate('/')
    aToken && setAToken ('')
    aToken && localStorage.removeItem('aToken')
    dToken && setDToken ('')
    dToken && localStorage.removeItem('dToken')

  }

  return (
    <div className="w-full border-b bg-white px-4 sm:px-6 lg:px-10 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Left side */}
        <div className="flex items-center gap-3">
          <img
            src={assets.admin_logo}
            alt="logo"
            className="w-34 sm:w-38 cursor-pointer"
          />

          <p className="border px-2.5 py-0.5 rounded-full border-gray-500 text-gray-700">
            {aToken ? "Admin" : "Doctor"}
          </p>
        </div>

        {/* Right side */}
        <button
          className="px-10 py-2 rounded-full bg-blue-500 border-gray-500 text-white"
        onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  )
}

export default Navbar