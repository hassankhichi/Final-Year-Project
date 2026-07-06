import React, { useContext, useEffect, useState } from "react";
import { DoctorContext } from "../../context/DoctorContext";
import { AppContext } from "../../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import { assets } from "../../../../frontend/src/assets/assets_frontend/assets";

const DoctorProfile = () => {
  const { dToken, profileData, setProfileData, getProfileData, backendUrl } =
    useContext(DoctorContext);
  const { currency } = useContext(AppContext);
  const [isEdit, setIsEdit] = useState(false);

  const updateProfile = async () => {
    try {
      const updateData = {
        address: profileData.address,
        fees: profileData.fees,
        available: profileData.available,
      };
      const { data } = await axios.post(
        `${backendUrl}/api/doctor/update-profile`,
        updateData,
        { headers: { dToken } },
      );

      if (data.success) {
        toast.success(data.message);
        setIsEdit(false);
        getProfileData();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
      console.log(error);
    }
  };

  useEffect(() => {
    if (dToken) {
      getProfileData();
    }
  }, [dToken]);

  if (!profileData) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-lg font-semibold">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-gray-100 flex justify-center p-4 sm:p-6 lg:p-10">
      <div className="bg-white w-full max-w-5xl rounded-xl shadow-md p-4 sm:p-6 lg:p-8">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Doctor Image */}
          <div className="flex justify-center md:justify-start">
            <img
              src={profileData?.image}
              alt="doctor"
              className="w-40 h-40 sm:w-48 sm:h-48 object-cover rounded-lg border"
            />
          </div>

          {/* Doctor Info */}
          <div className="flex-1">
            <p className="flex items-center gap-2 text-xl sm:text-2xl lg:text-3xl font-bold text-gray-800">
              {profileData?.name}

              <img
                src={assets.verified_icon}
                alt="verified"
                className="w-4 h-4 sm:w-4 sm:h-4 object-contain"
              />
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mt-2">
              <p className="text-gray-600 text-sm sm:text-base">
                {profileData?.degree} - {profileData?.speciality}
              </p>
              <button className="w-fit px-3 py-1 text-xs sm:text-sm bg-blue-100 text-blue-700 rounded-full">
                {profileData?.experience}
              </button>
            </div>

            <div className="mt-4">
              <p className="font-semibold text-gray-700">About:</p>
              <p className="text-gray-600 text-sm sm:text-base mt-1">
                {profileData?.about}
              </p>
            </div>

            <p className="mt-4 text-gray-700 font-medium text-sm sm:text-base">
              Appointment Fee:
              <span className="text-green-600 font-semibold ml-2">
                {currency}
                {isEdit ? (
                  <input
                    type="number"
                    onChange={(e) =>
                      setProfileData((prev) => ({
                        ...prev,
                        fees: e.target.value,
                      }))
                    }
                    value={profileData.fees}
                  />
                ) : (
                  profileData?.fees
                )}
              </span>
            </p>

            <div className="mt-3">
              <p className="font-semibold text-gray-700">Address:</p>
              <p className="text-gray-600 text-sm sm:text-base">
                {isEdit ? (
                  <input
                    type="text"
                    onChange={(e) =>
                      setProfileData((prev) => ({
                        ...prev,
                        address: { ...prev.address, line1: e.target.value },
                      }))
                    }
                    value={profileData.address?.line1 || ""}
                  />
                ) : (
                  profileData?.address?.line1
                )}
              </p>
              <p className="text-gray-600 text-sm sm:text-base">
                {isEdit ? (
                  <input
                    type="text"
                    onChange={(e) =>
                      setProfileData((prev) => ({
                        ...prev,
                        address: { ...prev.address, line2: e.target.value },
                      }))
                    }
                    value={profileData.address?.line2 || ""}
                  />
                ) : (
                  profileData?.address?.line2
                )}
              </p>
            </div>

            {/* Availability */}
            <div className="flex items-center gap-2 mt-4">
              <input
                onChange={() =>
                  isEdit &&
                  setProfileData((prev) => ({
                    ...prev,
                    available: !prev.available,
                  }))
                }
                checked={profileData.available}
                type="checkbox"
                className="w-4 h-4"
              />
              <label className="text-gray-700 text-sm sm:text-base">
                Available
              </label>
            </div>

            {isEdit ? (
              <button
                onClick={updateProfile}
                className="mt-5 w-full sm:w-auto px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Save
              </button>
            ) : (
              <button
                onClick={() => setIsEdit(true)}
                className="mt-5 w-full sm:w-auto px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Edit
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;
