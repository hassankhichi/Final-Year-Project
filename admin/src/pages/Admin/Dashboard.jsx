import React from "react";
import { useContext } from "react";
import { AdminContext } from "../../context/AdminContext";
import { useEffect } from "react";
import { assets } from "../../assets/assets";
import { AppContext } from "../../context/AppContext";

const Dashboard = () => {
  const { aToken, getDashData, cancelAppointment, dashData } =
    useContext(AdminContext);
  const { slotDateFormat } = useContext(AppContext);

  useEffect(() => {
    if (aToken) {
      getDashData();
    }
  }, [aToken]);

  return (
    dashData && (
      <div className="w-full px-3 sm:px-5 py-4">
        {/* Dashboard Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Doctors */}
          <div className="flex items-center gap-3 bg-white p-4 sm:p-5 rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:scale-[1.02] transition-all duration-300 cursor-pointer">
            <img
              className="w-12 sm:w-14 lg:w-16"
              src={assets.doctor_icon}
              alt=""
            />
            <div>
              <p className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-700">
                {dashData.doctors}
              </p>
              <p className="text-gray-400 text-sm sm:text-base">Doctors</p>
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

        {/* Latest Bookings Section */}
        <div className="mt-8 bg-white border border-gray-200 rounded-xl shadow-sm">
          {/* Header */}
          <div className="flex items-center gap-2 border-b px-4 sm:px-6 py-4">
            <img className="w-5 sm:w-6" src={assets.list_icon} alt="" />
            <p className="font-semibold text-gray-700 text-base sm:text-lg">
              Latest Bookings
            </p>
          </div>

          {/* Appointment List */}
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
                    src={item.docData.image}
                    alt=""
                  />

                  <div>
                    <p className="font-medium text-gray-700 text-sm sm:text-base">
                      {item.docData.name}
                    </p>

                    <p className="text-xs sm:text-sm text-gray-400">
                      {slotDateFormat(item.slotDate)}
                    </p>
                  </div>
                </div>

                {/* Cancel Button */}
                <div>
                  {item.cancelled ? (
                    <p className="text-red-500 text-xs sm:text-sm font-semibold">
                      Cancelled
                    </p>
                  ) : (
                    <img
                      onClick={() => cancelAppointment(item._id)}
                      className="w-6 sm:w-8 cursor-pointer hover:scale-110 transition"
                      src={assets.cancel_icon}
                      alt=""
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  );
};

export default Dashboard;
