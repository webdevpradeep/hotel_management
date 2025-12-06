import React from "react";
import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhone,
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaStar,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#0b0e11] text-white pt-16 mt-20">

      {/* TOP AREA */}
      <div className="max-w-7xl mx-auto px-6 
        grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12">

        {/* BRAND */}
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-extrabold text-yellow-400 flex items-center gap-2 justify-center md:justify-start">
            <FaStar className="text-yellow-400" /> HotelPro Luxury
          </h2>

          <p className="text-gray-400 mt-4 leading-6 text-sm">
            Experience unmatched comfort, luxury and premium hospitality.  
            Your satisfaction is our priority.
          </p>

          {/* SOCIAL ICONS */}
          <div className="flex gap-5 mt-6 justify-center md:justify-start">
            <FaFacebookF className="text-xl hover:text-yellow-400 transition cursor-pointer" />
            <FaInstagram className="text-xl hover:text-yellow-400 transition cursor-pointer" />
            <FaTwitter className="text-xl hover:text-yellow-400 transition cursor-pointer" />
          </div>
        </div>

        {/* LINKS */}
        <div className="text-center md:text-left">
          <h3 className="text-xl font-semibold text-yellow-400 mb-4">Quick Links</h3>
          <ul className="text-gray-300 space-y-2">
            <li className="hover:text-white cursor-pointer transition">Home</li>
            <li className="hover:text-white cursor-pointer transition">Rooms</li>
            <li className="hover:text-white cursor-pointer transition">Book Now</li>
            <li className="hover:text-white cursor-pointer transition">Offers</li>
            <li className="hover:text-white cursor-pointer transition">Gallery</li>
          </ul>
        </div>

        {/* SERVICES */}
        <div className="text-center md:text-left">
          <h3 className="text-xl font-semibold text-yellow-400 mb-4">Our Services</h3>
          <ul className="text-gray-300 space-y-2">
            <li className="hover:text-white cursor-pointer transition">Room Service 24/7</li>
            <li className="hover:text-white cursor-pointer transition">Luxury Suites</li>
            <li className="hover:text-white cursor-pointer transition">Swimming Pool</li>
            <li className="hover:text-white cursor-pointer transition">Conference Hall</li>
            <li className="hover:text-white cursor-pointer transition">Airport Pickup</li>
          </ul>
        </div>

        {/* CONTACT */}
        <div className="text-center md:text-left">
          <h3 className="text-xl font-semibold text-yellow-400 mb-4">Contact Us</h3>

          <p className="flex items-center justify-center md:justify-start gap-3 text-gray-300">
            <FaPhone className="text-yellow-400" /> +91 9876543210
          </p>

          <p className="flex items-center justify-center md:justify-start gap-3 text-gray-300 mt-3">
            <FaEnvelope className="text-yellow-400" /> support@hotelpro.com
          </p>

          <p className="flex items-center justify-center md:justify-start gap-3 text-gray-300 mt-3">
            <FaMapMarkerAlt className="text-yellow-400" /> Mumbai, India
          </p>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="mt-12 border-t border-gray-700 py-6 bg-[#090b0d] text-center">
        <p className="text-gray-400 text-sm">
          © {new Date().getFullYear()} HotelPro Luxury — All Rights Reserved.
        </p>
      </div>

    </footer>
  );
}
