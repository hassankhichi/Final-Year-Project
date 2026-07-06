import React, { useContext, useEffect } from "react";
import { AdminContext } from "../../context/AdminContext";
import { AppContext } from "../../context/AppContext";
import { assets } from "../../assets/assets";

const AllAppointments = () => {

  const { calculateAge, slotDateFormat, currency } = useContext(AppContext);
  const { aToken, appointments, getAllAppointments, cancelAppointment } = useContext(AdminContext);

  useEffect(() => {
    if (aToken) {
      getAllAppointments();
    }
  }, [aToken]);

  return (
    <div className="w-full max-w-6xl mx-auto p-4">

      <p className="mb-4 text-lg font-semibold text-gray-700">
        All Appointments
      </p>

      <div className="bg-white border rounded-lg text-sm max-h-[80vh] min-h-[60vh] overflow-y-auto overflow-x-auto">

        {/* Table Header */}
        <div className="hidden sm:grid grid-cols-[0.5fr_3fr_1fr_2fr_3fr_1fr_1fr] py-3 px-6 border-b font-semibold text-gray-700 bg-gray-50">
          <p>#</p>
          <p>Patient</p>
          <p>Age</p>
          <p>Date & Time</p>
          <p>Doctor</p>
          <p>Fee</p>
          <p>Actions</p>
        </div>

        {/* Table Body */}
        {appointments.map((item, index) => (
          <div
            key={index}
            className="flex flex-col sm:grid sm:grid-cols-[0.5fr_3fr_1fr_2fr_3fr_1fr_1fr] gap-2 sm:gap-0 items-start sm:items-center text-gray-600 py-3 px-6 border-b hover:bg-gray-50"
          >

            <p className="hidden sm:block">{index + 1}</p>

            {/* Patient */}
            <div className="flex items-center gap-2">
              <img
                className="w-8 h-8 rounded-full object-cover"
                src={item.userData.image}
                alt=""
              />
              <p>{item.userData.name}</p>
            </div>

            {/* Age */}
            <p className="max-sm:hidden">{calculateAge(item.userData.dob)}</p>

            {/* Date */}
            <p>
              {slotDateFormat(item.slotDate)} <br className="sm:hidden" /> {item.slotTime}
            </p>
            {/* doctor data */}
            <div className="flex items-center gap-2">
              <img
                className="w-8 h-8 rounded-full object-cover"
                src={item.docData.image}
                alt=""
              />
              <p>{item.docData.name}</p>
            </div>
            <p>
              {currency}{item.amount}
            </p>
            {
            item.cancelled
            ? <p className="text-red-600 text-sx font-medium">Cancelled</p>
            : <img onClick={()=>cancelAppointment(item._id)} className="w-10 cursor-pointer" src={assets.cancel_icon} alt="" />
            }
           
            

          </div>
        ))}
      </div>
    </div>
  );
};

export default AllAppointments;