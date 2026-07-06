
import React, { useState } from 'react';
import { useContext } from 'react';
import { AdminContext } from '../context/AdminContext';
import  axios  from 'axios';
import { toast } from 'react-toastify';
import { DoctorContext } from '../context/DoctorContext';

const Login = () => {

    const [state, setState] = useState('Admin')
    const [email,setEmail] = useState('')
    const [password,setPassword] = useState('')

    const {setAToken,backendUrl} = useContext(AdminContext)
    const {setDToken} = useContext(DoctorContext)


    const onSubmitHandler = async (event) => {
  event.preventDefault();

  try {
    if (state === 'Admin') {

      const { data } = await axios.post(
        backendUrl + '/api/admin/login',
        { email, password }
      );

      if (data.success) {
        localStorage.setItem('aToken', data.token);
        setAToken(data.token);
      } else {
        toast.error(data.message);
      }

    } else {

      const { data } = await axios.post(
        backendUrl + '/api/doctor/login',
        { email, password }
      );

      if (data.success) {
        localStorage.setItem('dToken', data.token);
        setDToken(data.token);
        console.log(data.token);
        
      } else {
        toast.error(data.message);
      }

    }

  } catch (error) {
    console.log(error);
    toast.error(error.message);
  }
};


  return (
    <form onSubmit={onSubmitHandler} className="min-h-[80vh] flex items-center justify-center px-4">
  <div className="w-full max-w-md bg-white border shadow-lg rounded-2xl p-6 sm:p-8">

    {/* Heading */}
    <p className="text-2xl sm:text-3xl font-semibold text-gray-800 text-center mb-6">
      <span className="text-blue-600">{state}</span> Login
    </p>

    {/* Email */}
    <div className="mb-4">
      <p className="text-sm text-gray-600 mb-1">Email</p>
      <input onChange={(e)=>setEmail(e.target.value)} value={email}
        type="email"
        required
        className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500 transition"
      />
    </div>

    {/* Password */}
    <div className="mb-6">
      <p className="text-sm text-gray-600 mb-1">Password</p>
      <input onChange={(e)=>setPassword(e.target.value)} value={password}
        type="password"
        required
        className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500 transition"
      />
    </div>

    {/* Button */}
    <button
      className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg font-medium transition"
    >
      Login
    </button>
    {
        state === "Admin"
        ? <p>Doctor Login? <span className='text-blue-700 underline cursor-pointer text-sm' onClick={()=>setState('Doctor')}>Click Here</span></p>
        : <p>Admin Login? <span className='text-blue-700 underline cursor-pointer text-sm' onClick={()=>setState('Admin')}>Click Here</span></p>
    }
    </div>
</form>
  )
}

export default Login