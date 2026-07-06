import React from "react";
import { Stethoscope, CalendarCheck, ShieldCheck } from "lucide-react"; // icons from lucide-react

const About = () => {
  return (
    <section className="w-full py-20 px-6 md:px-12 flex flex-col items-center">
      <div className="max-w-5xl w-full text-center">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold text-blue-700 mb-6">
          About <span className="text-blue-500">Doclo</span>
        </h2>

        {/* Subheading */}
        <p className="text-gray-600 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto mb-12">
          Doclo is a smart doctor appointment system that connects patients with verified healthcare
          professionals seamlessly. Book appointments, manage health records, and get quality care all in one platform.
        </p>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
          <div className="p-6 bg-[#CBF1F5] rounded-2xl shadow-md hover:shadow-lg hover:bg-[#A6E3E9] transition duration-300 flex flex-col items-center cursor-pointer">
            <Stethoscope className="text-blue-600 w-12 h-12 mb-4" />
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Expert Doctors
            </h3>
            <p className="text-gray-500 text-sm text-center">
              Access top-rated and verified medical professionals from various specialties.
            </p>
          </div>

          <div className="p-6 bg-[#CBF1F5] rounded-2xl shadow-md hover:shadow-lg hover:bg-[#A6E3E9] transition duration-300 flex flex-col items-center cursor-pointer">
            <CalendarCheck className="text-blue-600 w-12 h-12 mb-4" />
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Easy Appointments
            </h3>
            <p className="text-gray-500 text-sm text-center">
              Book, reschedule, or cancel appointments at your convenience, anytime.
            </p>
          </div>

          <div className="p-6 bg-[#CBF1F5] rounded-2xl shadow-md hover:shadow-lg hover:bg-[#A6E3E9] transition duration-300 flex flex-col items-center cursor-pointer">
            <ShieldCheck className="text-blue-600 w-12 h-12 mb-4" />
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Secure Platform
            </h3>
            <p className="text-gray-500 text-sm text-center">
              Your data and medical history are encrypted and securely stored with us.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
