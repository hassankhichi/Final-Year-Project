import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { assets } from "../assets/assets_frontend/assets";
import RelatedDoctors from "../components/RelatedDoctors";
import { toast } from "react-toastify";
import axios from "axios";

const Appointment = () => {
  const { docId } = useParams();
  const { doctors, currency, backendUrl, token, getDoctorsData } =
    useContext(AppContext);

  const [docInfo, setDocInfo] = useState(null);
  const [docSlots, setDocSlots] = useState([]);
  const [slotIndex, setSlotIndex] = useState(0);
  const [slotTime, setSlotTime] = useState("");

  const daysOfWeek = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  const navigate = useNavigate();

  const getAvailableSlot = async () => {
    const slots = [];
    const now = new Date();
    const today = new Date();

    for (let i = 0; i < 7; i++) {
      const currentDate = new Date(today);
      currentDate.setDate(today.getDate() + i);

      const endTime = new Date(today);
      endTime.setDate(today.getDate() + i);
      endTime.setHours(21, 0, 0, 0);

      if (i === 0) {
        currentDate.setHours(Math.max(10, now.getHours()));
        currentDate.setMinutes(now.getMinutes() > 30 ? 30 : 0);
      } else {
        currentDate.setHours(10);
        currentDate.setMinutes(0);
      }

      const timeSlot = [];

      while (currentDate < endTime) {
        const formattedTime = currentDate.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        });

        let day = currentDate.getDate();
        let month = currentDate.getMonth() + 1;
        let year = currentDate.getFullYear();

        const slotDate = day + "_" + month + "_" + year;
        const slotTime = formattedTime;

        // ❗ check if slot is already booked
        const isSlotAvailable =
          docInfo.slots_booked &&
          docInfo.slots_booked[slotDate] &&
          docInfo.slots_booked[slotDate].includes(slotTime)
            ? false
            : true;

        const isPast = i === 0 && currentDate.getTime() < now.getTime();

        // ✅ Only add slot if it is available
        if (isSlotAvailable && !isPast) {
          timeSlot.push({
            datetime: new Date(currentDate),
            time: formattedTime,
            available: true,
          });
        }

        currentDate.setMinutes(currentDate.getMinutes() + 30);
      }

      slots.push(timeSlot);
    }

    setDocSlots(slots);
  };
  const bookAppointment = async () => {
    if (!token) {
      toast.warn("Login to book appointment");
      return navigate("/login");
    }

    try {
      const selectedSlot = docSlots[slotIndex].find(
        (slot) => slot.time === slotTime,
      );

      if (!selectedSlot) {
        return toast.error("Please select a time slot");
      }

      const date = selectedSlot.datetime;

      let day = date.getDate();
      let month = date.getMonth() + 1;
      let year = date.getFullYear();

      const slotDate = day + "_" + month + "_" + year;

      const { data } = await axios.post(
        backendUrl + "/api/user/book-appointment",
        { docId, slotDate, slotTime },
        { headers: { token } },
      );

      if (data.success) {
        toast.success(data.message);
        getDoctorsData();
        navigate("/my-appointment");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };
  useEffect(() => {
    if (docInfo) getAvailableSlot();
  }, [docInfo]);

  useEffect(() => {
    if (doctors && docId) {
      const foundDoc = doctors.find((doc) => doc._id === docId);
      setDocInfo(foundDoc || null);
    }
  }, [doctors, docId]);

  if (!docInfo) {
    return <div className="p-4 text-center">Loading doctor details...</div>;
  }

  return (
    <div className="px-3 sm:px-6 lg:px-10 max-w-7xl mx-auto">
      {/* Doctor details */}
      <div className="flex flex-col lg:flex-row gap-4 lg:gap-6">
        <div className="w-full lg:w-1/3">
          <img
            className="bg-primary w-full h-auto rounded-xl object-cover"
            src={docInfo.image}
            alt={docInfo.name}
          />
        </div>

        <div className="flex-1 border border-gray-300 p-4 sm:p-6 rounded-lg">
          <p className="font-medium text-lg sm:text-xl flex flex-wrap gap-2 items-center">
            {docInfo.name}
            <img className="w-4" src={assets.verified_icon} alt="verified" />
          </p>

          <p className="text-sm sm:text-base font-light mt-2">
            {docInfo.degree} - {docInfo.speciality}
            <span className="border border-gray-400 ml-2 px-2 text-xs py-0.5 rounded-full">
              {docInfo.experience}
            </span>
          </p>

          <div className="mt-3">
            <p className="font-mono">About</p>
            <p className="font-light text-sm sm:text-base mt-2 leading-relaxed">
              {docInfo.about}
            </p>
          </div>

          <p className="mt-4 font-medium text-base sm:text-lg">
            Appointment fee: {currency}
            {docInfo.fees}
          </p>
        </div>
      </div>

      {/* Booking slot */}
      <div className="mt-8 font-medium">
        <p className="text-lg sm:text-xl">Booking Slot</p>

        {/* Days */}
        <div className="flex gap-3 overflow-x-auto py-3">
          {docSlots.length > 0 &&
            docSlots.map((item, index) => (
              <div
                key={index}
                onClick={() => setSlotIndex(index)}
                className={`text-center px-4 py-4 min-w-[70px] sm:min-w-[80px] rounded-full cursor-pointer text-sm sm:text-base whitespace-nowrap ${
                  slotIndex === index
                    ? "bg-primary text-white"
                    : "border border-gray-300"
                }`}
              >
                <p>{item[0] && daysOfWeek[item[0].datetime.getDay()]}</p>
                <p>{item[0] && item[0].datetime.getDate()}</p>
              </div>
            ))}
        </div>

        {/* Time slots */}
        <div className="flex gap-3 overflow-x-auto py-3">
          {docSlots.length > 0 &&
            docSlots[slotIndex]?.map((item, index) => (
              <p
                key={index}
                onClick={() => item.available && setSlotTime(item.time)}
                className={`text-xs sm:text-sm text-center rounded-full px-3 py-2 cursor-pointer whitespace-nowrap ${
                  !item.available
                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                    : item.time === slotTime
                      ? "bg-primary text-white"
                      : "text-gray-500 border border-gray-300"
                }`}
              >
                {item.available ? item.time.toLowerCase() : "Not available"}
              </p>
            ))}
        </div>

        {slotTime && (
          <button
            onClick={bookAppointment}
            className="mt-6 w-full sm:w-auto bg-primary-200 cursor-pointer text-white px-6 py-3 rounded-full"
          >
            Confirm Booking
          </button>
        )}
      </div>

      {/* Related Doctors */}
      <div className="mt-12">
        <RelatedDoctors docId={docId} speciality={docInfo.speciality} />
      </div>
    </div>
  );
};

export default Appointment;
