import React, { useState } from "react";
import { assets } from "../assets/assets_frontend/assets";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";

const MyProfile = () => {
  const  {userData,setUserData,token,backendUrl, loadUserProfileData} = useContext(AppContext)

  const [isEdit, setIsEdit] = useState(false);
  const [image,setImage] = useState(false)

  const updateUserProfileData = async ()=>{
    try {
      
      const formData = new FormData()
      formData.append('name',userData.name)
      formData.append('phone',userData.phone)
      formData.append('address',JSON.stringify(userData.address))
      formData.append('gender',userData.gender)
      formData.append('dob',userData.dob)

      image && formData.append('image',image)

const { data } = await axios.post(
      backendUrl + "/api/user/update-profile",
      formData,
      {
        headers:{token}
      }
    );
      if(data.success){
        toast.success(data.message)
        await loadUserProfileData()
        setIsEdit(false)
        setImage(false)
      }else{
        toast.error(data.message)
        
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message)
      
    }
  }

  return userData && (
    <div className="min-h-screen flex justify-center items-center px-4 py-8">
      <div className="w-full max-w-2xl shadow rounded-xl p-6 space-y-6">

        {
          isEdit ? <label htmlFor="image">
            <div className="inline-block relative cursor-pointer">
              <img className="w-36 rounded opacity-75" src={image ? URL.createObjectURL(image): userData.image} alt="" />
              <img className="w-10 absolute botton-12 right-12" src={image ? '' : assets.upload_icon} alt="" />
            
            </div>
            <input onChange={(e)=>setImage(e.target.files[0])} type="file" id="image" hidden/>
          </label>
          : <img
          src={userData.image}
          alt=""
          className="w-24 h-24 rounded-full object-cover mx-auto border"
        />
        }

        

        {isEdit ? (
          <input
            type="text"
            value={userData.name}
            onChange={(e) =>
              setUserData((prev) => ({ ...prev, name: e.target.value }))
            }
            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-black"
          />
        ) : (
          <p className="text-xl font-semibold text-center">
            {userData.name}
          </p>
        )}

        <hr className="border-gray-200" />

        <p className="text-lg font-medium">Contact information</p>

        <div className="space-y-4 text-sm">

          <div>
            <p className="text-gray-500">Email Id:</p>
            <p>{userData.email}</p>
          </div>

          <div>
            <p className="text-gray-500">Phone:</p>
            {isEdit ? (
              <input
                type="text"
                value={userData.phone}
                onChange={(e) =>
                  setUserData((prev) => ({ ...prev, phone: e.target.value }))
                }
                className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-black"
              />
            ) : (
              <p>{userData.phone}</p>
            )}
          </div>

          <div>
            <p className="text-gray-500">Address:</p>
            {isEdit ? (
              <div className="space-y-2">
                <input
                  onChange={(e) =>
                    setUserData((prev) => ({
                      ...prev,
                      address: { ...prev.address, line1: e.target.value },
                    }))
                  }
                  value={userData.address.line1}
                  type="text"
                  className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-black"
                />
                <input
                  onChange={(e) =>
                    setUserData((prev) => ({
                      ...prev,
                      address: { ...prev.address, line2: e.target.value },
                    }))
                  }
                  value={userData.address.line2}
                  type="text"
                  className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-black"
                />
              </div>
            ) : (
              <p>
                {userData.address.line1}
                <br />
                {userData.address.line2}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-4">
  <p className="text-lg font-medium">Basic Information</p>

  {/* Gender */}
  <div>
    <p className="text-gray-500 text-sm">Gender:</p>
    {isEdit ? (
      <select
        onChange={(e) =>
          setUserData((prev) => ({ ...prev, gender: e.target.value }))
        }
        value={userData.gender}
        className="w-full sm:w-48 border rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-black"
      >
        <option value="Male">Male</option>
        <option value="Female">Female</option>
      </select>
    ) : (
      <p>{userData.gender}</p>
    )}
  </div>

  {/* Date of Birth */}
  <div>
    <p className="text-gray-500 text-sm">Date of Birth:</p>

    {isEdit ? (
      <input
        type="date"
        value={userData.dob || ""}
        onChange={(e) =>
          setUserData((prev) => ({ ...prev, dob: e.target.value }))
        }
        className="w-full sm:w-48 border rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-black"
      />
    ) : (
      <p className="text-gray-800">
        {userData.dob ? new Date(userData.dob).toLocaleDateString() : "Not added"}
      </p>
    )}
  </div>
</div>

        <div className="pt-4">
          {isEdit ? (
            <button
              onClick={updateUserProfileData}
              className="cursor-pointer w-full sm:w-auto px-6 py-2 bg-blue-700 text-white rounded-md hover:bg-gray-800 transition"
            >
              Save
            </button>
          ) : (
            <button
              onClick={() => setIsEdit(true)}
              className="cursor-pointer w-full sm:w-auto px-6 py-2 border border-black rounded-md hover:bg-black hover:text-white transition"
            >
              Edit
            </button>
          )}
        </div>

      </div>
    </div>
  );
};

export default MyProfile;
