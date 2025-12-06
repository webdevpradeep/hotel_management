import React, { useState } from "react";
import { useParams } from "react-router";
import rooms from "../data/rooms";

export default function Booking() {
  const { roomId } = useParams();
  const room = rooms.find((r) => r.id == roomId);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
  });

  const submitBooking = () => {
    alert(
      `✔ Booking Successful!\nRoom: ${rooms.title}\nName: ${form.name}\nPhone: ${form.phone}`
    );
  };

  return (
    <div className="max-w-lg mx-auto p-6 bg-white shadow-lg mt-10 rounded-lg">
      <h2 className="text-3xl font-bold mb-4">Book {rooms.title}</h2>

      <input
        type="text"
        placeholder="Your Name"
        className="w-full p-2 border rounded mb-3"
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <input
        type="text"
        placeholder="Phone Number"
        className="w-full p-2 border rounded mb-3"
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
      />

      <input
        type="date"
        className="w-full p-2 border rounded mb-3"
        onChange={(e) => setForm({ ...form, date: e.target.value })}
      />

      <button
        onClick={submitBooking}
        className="w-full bg-green-600 text-white py-2 rounded"
      >
        Confirm Booking
      </button>
    </div>
  );
}
