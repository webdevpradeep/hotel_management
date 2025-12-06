import React from "react";
import { Link } from "react-router";
import rooms from "../data/rooms";

export default function Rooms() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold mb-6">Available Rooms</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {rooms.map((room) => (
          <div
            key={room.id}
            className="bg-white shadow-lg rounded-lg p-4 text-center"
          >
            <img
              src={room.img}
              className="w-full h-48 object-cover rounded-lg"
              alt={room.title}
            />

            <h3 className="text-xl font-bold mt-3">{room.title}</h3>
            <p className="text-gray-600">{room.description}</p>
            <p className="text-lg font-semibold mt-2">
              ₹ {room.price} / night
            </p>

            <Link
              to={`/booking/${room.id}`}
              className="mt-4 block bg-blue-600 text-white py-2 rounded-lg"
            >
              Book Now
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
