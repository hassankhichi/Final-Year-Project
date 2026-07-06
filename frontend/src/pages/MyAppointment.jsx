import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useEffect } from "react";

const MyAppointment = () => {
  const { backendUrl, token, getDoctorsData } = useContext(AppContext);
  const [appointments, setAppointments] = useState([]);
  
  const months = ["","Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]

  const slotDateFormat = (slotDate)=>{
    const dateArray = slotDate.split('_')
    return dateArray[0]+" "+months[Number(dateArray[1])] + " " + dateArray[2]
  }

  const getUserAppointments = async () => {
    try {
      const { data } = await axios.get(backendUrl + "/api/user/appointments", {
        headers: { token },
        
      });
      if (data.success) {
        setAppointments([...data.appointments].reverse());
        console.log(data.appointments);
        console.log("Appointments from API:", data);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  const cancelAppointment = async (appointmentId)=>{
    try {
      const {data}= await axios.post(backendUrl+ '/api/user/cancel-appointment',{appointmentId},{headers:{token}})
      if(data.success){
        toast.success(data.message)
        getUserAppointments()
        getDoctorsData()
      }else{
        toast.error(data.message)
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  }

  useEffect(() => {
    if (token) {
      getUserAppointments();
    }
  }, [token]);
  return (
    <div className="px-4 sm:px-8 lg:px-20 py-8 min-h-screen">
      {/* Heading */}
      <p className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-6">
        My Appointment
      </p>

      {/* Appointment List */}
      <div className="space-y-6">
        {appointments.slice(0, 3).map((item, index) => (
          <div
            key={index}
            className="bg-[#CBF1F5] shadow-md rounded-xl p-4 sm:p-6 flex flex-col lg:flex-row gap-5 hover:shadow-lg transition"
          >
            {/* Doctor Image */}
            <div className="flex justify-center lg:justify-start">
              <img
                src={item.docData.image}
                alt=""
                className="w-28 h-28 sm:w-32 sm:h-32 rounded-lg object-cover border"
              />
            </div>

            {/* Doctor Info */}
            <div className="flex-1 text-center lg:text-left">
              <p className="text-lg sm:text-xl font-semibold text-gray-800">
                {item.docData.name}
              </p>
              <p className="text-gray-500 mb-2">{item.docData.speciality}</p>

              <p className="font-medium text-gray-700">Address:</p>
              <p className="text-gray-500">{item.docData.address?.line1}</p>
              <p className="text-gray-500 mb-2">{item.docData.address?.line2}</p>

              <p className="text-gray-600">
                <span className="font-medium text-gray-800">Date & Time:</span>{" "}
                {slotDateFormat(item.slotDate)} | {item.slotTime}
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
              {!item.cancelled && item.payment && !item.isCompleted && <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition">
                Pay Online
              </button>}
              {
                !item.cancelled && item.payment && !item.isCompleted && <button onClick={()=>cancelAppointment(item._id)} className="border border-red-500 text-red-500 hover:bg-red-500 hover:text-white px-5 py-2 rounded-lg transition">
                Cancel Appointment
              </button>
              }
             {
              item.cancelled && item.payment && !item.isCompleted && <button className="border border-red-500 text-red-500 hover:bg-red-500 hover:text-white px-5 py-2 rounded-lg transition">Appointment Cancelled</button>
             }
             {
              item.isCompleted && <button className="sm:min-w-48 py-2 border border-green-500 bg-green-500 rounded text-white">Completed</button>
             }
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyAppointment;
