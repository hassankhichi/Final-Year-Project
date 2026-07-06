import React, { useContext, useEffect } from "react";
import { DoctorContext } from "../../context/DoctorContext";
import { assets } from "../../assets/assets";
import { AppContext } from "../../context/AppContext";

const DoctorDashboard = () => {
  const { dToken, dashData, setDashData, getDashData ,cancelAppointment,completeAppointment} = useContext(DoctorContext);
    const{currency,slotDateFormat} = useContext(AppContext)

  useEffect(() => {
    if (dToken) {
      getDashData();
    }
  }, [dToken]);

  return (
    dashData && (
      <div className="m-5">
        {/* Dashboard Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Doctors */}
          <div className="flex items-center gap-3 bg-white p-4 sm:p-5 rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:scale-[1.02] transition-all duration-300 cursor-pointer">
            <img
              className="w-12 sm:w-14 lg:w-16"
              src={assets.earning_icon}
              alt=""
            />
            <div>
              <p className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-700">
                {currency}{dashData.earnings}
              </p>
              <p className="text-gray-400 text-sm sm:text-base">Earnings</p>
            </div>
          </div>

          {/* Appointments */}
          <div className="flex items-center gap-3 bg-white p-4 sm:p-5 rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:scale-[1.02] transition-all duration-300 cursor-pointer">
            <img
              className="w-12 sm:w-14 lg:w-16"
              src={assets.appointments_icon}
              alt=""
            />
            <div>
              <p className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-700">
                {dashData.appointments}
              </p>
              <p className="text-gray-400 text-sm sm:text-base">Appointments</p>
            </div>
          </div>

          {/* Patients */}
          <div className="flex items-center gap-3 bg-white p-4 sm:p-5 rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:scale-[1.02] transition-all duration-300 cursor-pointer">
            <img
              className="w-12 sm:w-14 lg:w-16"
              src={assets.patients_icon}
              alt=""
            />
            <div>
              <p className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-700">
                {dashData.patients}
              </p>
              <p className="text-gray-400 text-sm sm:text-base">Patients</p>
            </div>
          </div>
        </div>
        <div className="divide-y max-h-[400px] overflow-y-auto">
                    {dashData.latestAppointments.map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between px-4 sm:px-6 py-4 hover:bg-gray-50 transition"
                      >
                        {/* Doctor Info */}
                        <div className="flex items-center gap-3 sm:gap-4">
                          <img
                            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover"
                            src={item.userData.image}
                            alt=""
                          />
        
                          <div>
                            <p className="font-medium text-gray-700 text-sm sm:text-base">
                              {item.userData.name}
                            </p>
        
                            <p className="text-xs sm:text-sm text-gray-400">
                              {slotDateFormat(item.slotDate)}
                            </p>
                          </div>
                        </div>
        
                        {/* Cancel Button */}
                        <div>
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
    )
  );
};

export default DoctorDashboard;
