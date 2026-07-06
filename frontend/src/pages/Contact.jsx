import React from "react";
import { Mail, Phone, MapPin } from "lucide-react"; // install: npm install lucide-react

const Contact = () => {
  return (
    <section className="w-full py-20 px-6 md:px-12 flex flex-col items-center">
      <div className="max-w-5xl w-full text-center">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold text-blue-700 mb-6">
          Contact <span className="text-blue-500">Doclo</span>
        </h2>

        <p className="text-gray-600 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto mb-12">
          Have questions, feedback, or need help booking your appointment?  
          Get in touch with our support team we’re always happy to assist you.
        </p>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="p-6 bg-[#CBF1F5] rounded-2xl shadow-md hover:shadow-lg hover:bg-[#A6E3E9] transition duration-300 flex flex-col items-center cursor-pointer">
            <Mail className="text-blue-600 w-10 h-10 mb-3" />
            <h3 className="text-lg font-semibold text-gray-800 mb-1">Email</h3>
            <p className="text-gray-500 text-sm">support@doclo.com</p>
          </div>

          <div className="p-6 bg-[#CBF1F5] rounded-2xl shadow-md hover:shadow-lg hover:bg-[#A6E3E9] transition duration-300 flex flex-col items-center cursor-pointer">
            <Phone className="text-blue-600 w-10 h-10 mb-3" />
            <h3 className="text-lg font-semibold text-gray-800 mb-1">Phone</h3>
            <p className="text-gray-500 text-sm">+92 300 1234567</p>
          </div>

          <div className="p-6 bg-[#CBF1F5] rounded-2xl shadow-md hover:shadow-lg hover:bg-[#A6E3E9] transition duration-300 flex flex-col items-center cursor-pointer">
            <MapPin className="text-blue-600 w-10 h-10 mb-3" />
            <h3 className="text-lg font-semibold text-gray-800 mb-1">Location</h3>
            <p className="text-gray-500 text-sm">Lahore, Pakistan</p>
          </div>
        </div>

        {/* Web3Forms Contact Form */}
        <form
          action="https://api.web3forms.com/submit"
          method="POST"
          className="max-w-3xl mx-auto shadow-md rounded-2xl p-8 text-left"
        >
          {/* Web3Forms access key */}
          <input
            type="hidden"
            name="access_key"
            value="a70260d5-0ab0-4183-b26e-135ac83bdec1"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              className="border border-gray-300 rounded-xl p-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              className="border border-gray-300 rounded-xl p-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>

          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            className="border border-gray-300 rounded-xl p-3 w-full mt-6 focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          ></textarea>

          <button
            type="submit"
            className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition duration-300"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
