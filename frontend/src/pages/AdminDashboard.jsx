import React from "react";

export default function AdminDashboard() {
  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <h2 className="text-3xl font-bold mb-6">Admin Dashboard</h2>

      <div className="grid grid-cols-3 gap-6 text-center">
        <div className="bg-white shadow p-6 rounded-lg">
          <h3 className="text-xl font-bold">Total Rooms</h3>
          <p className="text-4xl mt-2">12</p>
        </div>

        <div className="bg-white shadow p-6 rounded-lg">
          <h3 className="text-xl font-bold">Bookings</h3>
          <p className="text-4xl mt-2">87</p>
        </div>

        <div className="bg-white shadow p-6 rounded-lg">
          <h3 className="text-xl font-bold">Customers</h3>
          <p className="text-4xl mt-2">21</p>
        </div>
      </div>
    </div>
  );
}
