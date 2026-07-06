import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import { AdminContext } from "../context/AdminContext";
import { DoctorContext } from "../context/DoctorContext";
import { assets } from "../assets/assets";

const Sidebar = () => {
  const { aToken } = useContext(AdminContext);
  const { dToken } = useContext(DoctorContext);

  // Helper function to reduce repetition
  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-[18rem] cursor-pointer ${
      isActive ? "bg-[#F2F3FF] border-r-4 border-blue-700" : ""
    }`;

  return (
    <div className="min-h-screen bg-white border-r">
      {/* Admin Sidebar */}
      {aToken && (
        <ul className="text-gray-700 mt-5">
          <NavLink to="/admin-dashboard" className={navLinkClass}>
            <img src={assets.home_icon} alt="Dashboard Icon" />
            <p className="hidden md:block">Dashboard</p>
          </NavLink>
          <NavLink to="/all-appointments" className={navLinkClass}>
            <img src={assets.appointment_icon} alt="Appointments Icon" />
            <p className="hidden md:block">Appointments</p>
          </NavLink>
          <NavLink to="/add-doctor" className={navLinkClass}>
            <img src={assets.add_icon} alt="Add Doctor Icon" />
            <p className="hidden md:block">Add Doctor</p>
          </NavLink>
          <NavLink to="/doctor-list" className={navLinkClass}>
            <img src={assets.people_icon} alt="Doctors List Icon" />
            <p className="hidden md:block">Doctors List</p>
          </NavLink>
        </ul>
      )}

      {/* Doctor Sidebar */}
      {dToken && (
        <ul className="text-gray-700 mt-5">
          <NavLink to="/doctor-dashboard" className={navLinkClass}>
            <img src={assets.home_icon} alt="Dashboard Icon" />
            <p className="hidden md:block">Dashboard</p>
          </NavLink>
          <NavLink to="/doctor-appointments" className={navLinkClass}>
            <img src={assets.appointment_icon} alt="Appointments Icon" />
            <p className="hidden md:block">Appointments</p>
          </NavLink>
          <NavLink to="/doctor-profile" className={navLinkClass}>
            <img src={assets.people_icon} alt="Profile Icon" />
            <p className="hidden md:block">Profile</p>
          </NavLink>
        </ul>
      )}
    </div>
  );
};

export default Sidebar;