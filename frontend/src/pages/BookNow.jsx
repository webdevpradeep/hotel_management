import React from 'react';

export default function BookNow() {
  return (
    <div className="max-w-6xl mx-auto px-4 pt-24 pb-10">
      <h2 className="text-3xl font-bold mb-6">Book Your Stay</h2>

      <div className="bg-white shadow-lg rounded-lg p-6">
        <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Full Name"
            className="border p-3 rounded-lg"
          />
          <input
            type="email"
            placeholder="Email Address"
            className="border p-3 rounded-lg"
          />
          <input type="date" className="border p-3 rounded-lg" />
          <input type="date" className="border p-3 rounded-lg" />
          <input
            type="number"
            placeholder="Guests"
            className="border p-3 rounded-lg"
          />

          <button
            type="submit"
            className="mt-4 md:col-span-2 bg-yellow-500 py-3 rounded-lg font-bold text-white hover:bg-yellow-600 transition"
          >
            Confirm Booking
          </button>
        </form>
      </div>
    </div>
  );
}
