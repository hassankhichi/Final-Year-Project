import React, { useContext, useEffect } from "react";
import { AdminContext } from "../../context/AdminContext";

const DoctorsList = () => {
  const { doctors, aToken, getAllDoctors, changeAvailability } = useContext(AdminContext);

  useEffect(() => {
    if (aToken) {
      getAllDoctors();
    }
  }, [aToken]);

  return (
    <div className="w-full max-w-7xl mx-auto p-3 sm:p-5">
      <h1 className="text-xl sm:text-2xl font-semibold mb-6">All Doctors</h1>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {doctors.map((item, index) => (
          <div
            key={index}
            className="relative bg-gradient-to-br from-blue-600 to-blue-400 text-white rounded-2xl overflow-hidden shadow-lg hover:scale-[1.02] transition"
          >
            {/* Big Doctor Image */}
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-48 object-cover"
            />

            {/* Card Content */}
            <div className="p-4 flex flex-col gap-2">
              <p className="text-lg font-semibold">{item.name}</p>
              <p className="text-sm opacity-90">{item.speciality}</p>

              {/* Availability */}
              <div className="flex items-center gap-2 mt-2">
                <input
                onChange={()=>changeAvailability(item._id)}
                  type="checkbox"
                  checked={item.available}
                  className="accent-white"
                  
                />
                <p className="text-sm">Available</p>
              </div>
            </div>

            {/* Decorative chip like ATM card */}
            <div className="absolute top-4 right-4 w-10 h-6 bg-white/30 rounded-md"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DoctorsList;