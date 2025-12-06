import React, { useState } from "react";
import { Link } from "react-router";
import { FaHotel, FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-white/70 backdrop-blur-md shadow-lg z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* LOGO */}
        <div className="flex items-center gap-3 text-2xl font-extrabold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
          <FaHotel className="text-yellow-400" />
          HotelPro
        </div>

        {/* DESKTOP MENU */}
        <ul className="hidden md:flex gap-10 text-lg font-semibold">
          {["Home", "Rooms", "Offers", "Gallery", "Book Now"].map((item) => (
            <li key={item}>
              <Link
                to={`/${item === "Home" ? "" : item.toLowerCase().replace(/ /g, "")}`}
                className="hover:text-yellow-400 transition-all duration-300 hover:scale-110"
              >
                {item}
              </Link>
            </li>
          ))}
        </ul>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* MOBILE DROPDOWN MENU */}
      {open && (
        <div className="md:hidden bg-black/80 backdrop-blur-lg py-5 px-6 space-y-4 text-lg font-semibold text-center">
          <Link to="/" className="block hover:text-yellow-400">Home</Link>
          <Link to="/rooms" className="block hover:text-yellow-400">Rooms</Link>
          <Link to="/offers" className="block hover:text-yellow-400">Offers</Link>
          <Link to="/gallery" className="block hover:text-yellow-400">Gallery</Link>
          <Link to="/booknow" className="block hover:text-yellow-400">Book Now</Link>
        </div>
      )}
    </nav>
  );
}
