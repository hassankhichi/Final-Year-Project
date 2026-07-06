import React, { useContext, useState } from "react";
import { assets } from "../../assets/assets";
import { AdminContext } from "../../context/AdminContext";
import { toast } from "react-toastify";
import axios from "axios";

const AddDoctor = () => {

  const [docImg, setDocImg] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [experience, setExperience] = useState("1 Year");
  const [fees, setFees] = useState("");
  const [about, setAbout] = useState("");
  const [speciality, setSpeciality] = useState("Dermatologist");
  const [degree, setDegree] = useState("");
  const [address1, setAddress1] = useState("");
  const [address2, setAddress2] = useState("");

  const { backendUrl, aToken } = useContext(AdminContext);

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {

      if (!docImg) {
        return toast.error("Image not selected");
      }

      const formData = new FormData();

      formData.append("image", docImg);
      formData.append("name", name);
      formData.append("email", email);
      formData.append("password", password);
      formData.append("experience", experience);
      formData.append("fees", fees);
      formData.append("about", about);
      formData.append("speciality", speciality);
      formData.append("degree", degree);
      formData.append(
        "address",
        JSON.stringify({
          line1: address1,
          line2: address2
        })
      );

      // Debugging FormData
      for (let [key, value] of formData.entries()) {
        console.log(`${key}:`, value);
      }

      const { data } = await axios.post(
        `${backendUrl}/api/admin/add-doctor`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            aToken: aToken
          }
        }
      );

      if (data.success) {

        toast.success(data.message);

        // Reset Form
        setDocImg(null);
        setName("");
        setEmail("");
        setPassword("");
        setExperience("1 Year");
        setFees("");
        setAbout("");
        setSpeciality("Dermatologist");
        setDegree("");
        setAddress1("");
        setAddress2("");

      } else {
        toast.error(data.message);
      }

    } catch (error) {
      console.error(error);
      toast.error("Something went wrong while adding the doctor");
    }
  };

  return (
    <form
      onSubmit={onSubmitHandler}
      className="w-full max-w-6xl mx-auto bg-white p-4 sm:p-6 lg:p-8 rounded-xl shadow"
    >

      <p className="text-xl sm:text-2xl font-semibold mb-6">
        Add Doctor
      </p>

      <div className="flex flex-col gap-6">

        {/* Upload Image */}
        <div className="flex flex-col sm:flex-row items-center gap-4">

          <label htmlFor="doc-img" className="cursor-pointer">
            <img
              src={docImg ? URL.createObjectURL(docImg) : assets.upload_area}
              alt="Doctor"
              className="w-24 sm:w-32 border rounded-lg"
            />
          </label>

          <input
            type="file"
            id="doc-img"
            accept="image/*"
            hidden
            onChange={(e) => setDocImg(e.target.files[0])}
          />

          <p className="text-sm text-center sm:text-left">
            Upload doctor <br /> picture
          </p>

        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Left */}
          <div className="flex flex-col gap-4">

            <InputField
              label="Your Name"
              value={name}
              onChange={setName}
            />

            <InputField
              label="Doctor Email"
              value={email}
              onChange={setEmail}
              type="email"
            />

            <InputField
              label="Password"
              value={password}
              onChange={setPassword}
              type="password"
            />

            <div>
              <p className="text-sm">Experience</p>

              <select
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                className="w-full border rounded-lg px-3 py-2"
              >

                {Array.from({ length: 10 }, (_, i) => (
                  <option key={i + 1}>
                    {i + 1} Year
                  </option>
                ))}

              </select>
            </div>

            <InputField
              label="Fees"
              value={fees}
              onChange={setFees}
              type="number"
            />

          </div>

          {/* Right */}
          <div className="flex flex-col gap-4">

            <div>
              <p className="text-sm">Speciality</p>

              <select
                value={speciality}
                onChange={(e) => setSpeciality(e.target.value)}
                className="w-full border rounded-lg px-3 py-2"
              >

                <option>Gynecologist</option>
                <option>General Physician</option>
                <option>Dermatologist</option>
                <option>Pediatricians</option>
                <option>Neurologist</option>
                <option>Gastroenterologist</option>

              </select>
            </div>

            <InputField
              label="Education"
              value={degree}
              onChange={setDegree}
            />

            <div>
              <p className="text-sm">Address</p>

              <InputField
                label="Address 1"
                value={address1}
                onChange={setAddress1}
              />

              <InputField
                label="Address 2"
                value={address2}
                onChange={setAddress2}
              />

            </div>

          </div>

        </div>

        {/* About */}
        <div>

          <p className="text-sm">About Doctor</p>

          <textarea
            value={about}
            onChange={(e) => setAbout(e.target.value)}
            rows={5}
            placeholder="Write about doctor"
            className="w-full px-4 pt-2 border rounded-lg"
          />

        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:opacity-90 transition w-fit"
        >
          Add Doctor
        </button>

      </div>

    </form>
  );
};


// Reusable Input Component
const InputField = ({ label, value, onChange, type = "text" }) => {

  return (
    <div>

      <p className="text-sm">{label}</p>

      <input
        type={type}
        value={value}
        required
        placeholder={label}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border rounded-lg px-3 py-2"
      />

    </div>
  );
};

export default AddDoctor;
