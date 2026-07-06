import React from "react";
import { useContext } from "react";
import { DoctorContext } from "../../context/DoctorContext";
import { useEffect } from "react";
import { AppContext } from "../../context/AppContext";
import { assets } from "../../assets/assets";

const DoctorAppointments = () => {
  const {
    dToken,
    appointments,
    getAppointments,
    completeAppointment,
    cancelAppointment,
  } = useContext(DoctorContext);
  const { calculateAge, slotDateFormat, currency } = useContext(AppContext);
  useEffect(() => {
    getAppointments();
  }, [dToken]);

  return (
    <div className="w-full max-w-6xl m-5">
      <p className="mb-3 text-lg font-medium">All Appointments</p>

      <div className="bg-white border rounded text-sm max-h-[80vh] min-h-[50vh] overflow-y-scroll">
        {/* Table Header (Hidden on Mobile) */}
        <div className="hidden sm:grid grid-cols-[0.5fr_2fr_1fr_1fr_3fr_1fr_1fr] gap-1 py-3 px-6 border-b bg-gray-50 font-medium">
          <p>#</p>
          <p>Patient</p>
          <p>Payment</p>
          <p>Age</p>
          <p>Date & Time</p>
          <p>Fee</p>
          <p>Action</p>
        </div>

        {appointments.reverse().map((item, index) => (
          <div key={index} className="border-b">
            {/* Desktop / Tablet Row */}
            <div className="hidden sm:grid grid-cols-[0.5fr_2fr_1fr_1fr_3fr_1fr_1fr] items-center gap-1 py-3 px-6 hover:bg-gray-50">
  
  <p className="text-gray-600">{index + 1}</p>

  <div className="flex items-center gap-3">
    <img
      src={item.userData.image}
      alt=""
      className="w-9 h-9 rounded-full object-cover border"
    />
    <p className="font-medium text-gray-800">
      {item.userData.name}
    </p>
  </div>

  <p className="text-gray-600">
    {item.payment ? "Online" : "Cash"}
  </p>

  <p className="text-gray-600">
    {calculateAge(item.userData.dob)}
  </p>

  <p className="text-gray-600">
    {slotDateFormat(item.slotDate)}, {item.slotTime}
  </p>

  <p className="font-medium text-gray-800">
    {currency}{item.amount}
  </p>

  {/* Action */}
  <div className="flex items-center gap-3">
    {item.cancelled ? (
      <p className="text-red-500 font-medium">Cancelled</p>
    ) : item.isCompleted ? (
      <p className="text-green-500 font-medium">Completed</p>
    ) : (
      <>
        <img
          src={assets.cancel_icon}
          alt=""
          className="w-8 cursor-pointer hover:scale-110 transition"
          onClick={() => cancelAppointment(item._id)}
        />
        <img
          src={assets.tick_icon}
          alt=""
          className="w-8 cursor-pointer hover:scale-110 transition"
          onClick={() => completeAppointment(item._id)}
        />
      </>
    )}
  </div>

</div>

            {/* Mobile Card */}
            <div className="sm:hidden p-4 space-y-3">
              <div className="flex items-center gap-3">
                <img
                  src={item.userData.image}
                  alt=""
                  className="w-12 h-12 rounded-full object-cover border"
                />
                <div>
                  <p className="font-semibold text-gray-800">
                    {item.userData.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    Age: {calculateAge(item.userData.dob)}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-sm">
                <p className="text-gray-500">Payment</p>
                <p>{item.payment ? "Online" : "Cash"}</p>

                <p className="text-gray-500">Date</p>
                <p>{slotDateFormat(item.slotDate)}</p>

                <p className="text-gray-500">Time</p>
                <p>{item.slotTime}</p>

                <p className="text-gray-500">Fee</p>
                <p className="font-medium">
                  {currency}
                  {item.amount}
                </p>
              </div>

              {item.cancelled ? 
                <p className="text-red-500">Cancelled</p>
               : item.isCompleted ? 
                <p className="text-green-500">Completed</p>
               : 
                <div className="flex items-center gap-3">
                  <img
                    src={assets.cancel_icon}
                    alt=""
                    className="w-8 cursor-pointer hover:scale-110 transition"
                    onClick={() => cancelAppointment(item._id)}
                  />
                  <img
                    src={assets.tick_icon}
                    alt=""
                    className="w-8 cursor-pointer hover:scale-110 transition"
                    onClick={() => completeAppointment(item._id)}
                  />
                </div>
              }
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DoctorAppointments;
