import React, { useState } from "react";
import { motion } from "framer-motion";

export default function Offer1() {
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [showPayment, setShowPayment] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [success, setSuccess] = useState(false);

  const images = [
    {
      img: "https://www.rufinapremiere.com/images/gallery/lachung-pride/gallery14.jpg",
      title: "Luxury Premium Room",
      price: 2500,
    },
    {
      img: "https://www.bandbaajabarat.com/images/postgallery/1681539603la-savanna-resort-2.jpg",
      title: "Deluxe Resort Room",
      price: 3000,
    },
    {
      img: "https://q-xx.bstatic.com/xdata/images/hotel/max1024x768/17217082.jpg?k=a0ec57817c9a434636ba71a912f88a27251a89a16f452f39c7565d23deb7106c&o=&s=800x",
      title: "Modern Family Suite",
      price: 3500,
    },
    {
      img: "https://hotelcastillo.in/wp-content/uploads/2015/07/1641980239553618-1.jpg",
      title: "Couple Romantic Room",
      price: 2800,
    },
    {
        img:"https://tse3.mm.bing.net/th/id/OIP.vKi2JWaQRjxl7NEU7o0qTAHaFQ?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
        title:"Modern Family Suite",
        price:5500
    },
    {
        img:"https://tse3.mm.bing.net/th/id/OIP.RV0D6yo3zbo99tNv1s5PkwHaE7?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
        title:"Luxury Premium Room",
        price:4500
    }
  ];

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    guests: 1,
    checkIn: "",
    checkOut: "",
  });

  const [totalAmount, setTotalAmount] = useState(0);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });

    if (form.checkIn && form.checkOut && selectedRoom) {
      calculatePrice(form.checkIn, form.checkOut, selectedRoom.price);
    }
  };

  const calculatePrice = (start, end, price) => {
    const d1 = new Date(start),
      d2 = new Date(end);
    const diff = Math.ceil((d2 - d1) / (1000 * 60 * 60 * 24));
    setTotalAmount(diff > 0 ? diff * price : 0);
  };

  const handleContinue = () => {
    if (!form.name || !form.email || !form.phone || !form.checkIn || !form.checkOut) {
      alert("Please fill all details!");
      return;
    }
    setShowForm(false);
    setShowPayment(true);
  };

  const handleSuccess = () => {
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2500);
    setSelectedRoom(null);
    setShowPayment(false);
  };

  return (
    <div className="p-10 max-w-5xl mx-auto">

      {/* SUCCESS POPUP */}
      {success && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="fixed top-5 right-5 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg"
        >
          ✔ Payment Successful! Booking Confirmed.
        </motion.div>
      )}

      {/* HEADER */}
      {/* <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold mb-4"
      >
        🎉 20% OFF on First Booking
      </motion.h1> */}

{/* <p className="text-lg text-gray-700 mb-8">
  Choose your premium room & get instant 20% discount!
</p> */}


{/* PREMIUM OFFER HEADER */}
<motion.div
  initial={{ opacity: 0, y: -20 }}
  animate={{ opacity: 1, y: 0 }}
  className="text-center mb-10"
>

  {/* Attractive Offer Tag */}
  <div className="inline-block bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 text-white px-6 py-2 rounded-full text-xl font-semibold shadow-md">
    🎉 Limited Time Offer – 20% OFF!
  </div>

  {/* Main Title */}
  <h1 className="text-5xl font-extrabold mt-4 bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text drop-shadow-lg">
    Book Your Dream Stay Today!
  </h1>

  {/* Subtitle */}
  <p className="text-lg text-gray-600 mt-3 max-w-2xl mx-auto leading-relaxed">
    Experience luxury, comfort & world-class hospitality. Choose your premium room 
    and enjoy an exclusive <span className="font-bold text-green-600">20% instant discount</span> on your first booking.
  </p>
</motion.div>


      {/* GRID OF ROOMS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {images.map((room, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl shadow-lg overflow-hidden"
          >
            <img src={room.img} alt="Room" className="w-full h-64 object-cover" />

            <div className="p-4">
              <h3 className="text-xl font-bold mb-2">{room.title}</h3>

              <p className="text-gray-600 mb-3">
                Price per night:{" "}
                <span className="text-green-600 font-bold">₹ {room.price}</span>
              </p>

              <button
                onClick={() => {
                  setSelectedRoom(room);
                  setShowForm(true);
                }}
                className="w-full bg-yellow-500 py-2 rounded-lg text-black font-semibold hover:bg-yellow-400"
              >
                Book Now
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* CUSTOMER DETAILS POPUP */}
      {showForm && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex justify-center items-center p-4 z-50"
        >
          <motion.div
            initial={{ scale: 0.7 }}
            animate={{ scale: 1 }}
            className="bg-white w-full max-w-lg p-6 rounded-xl shadow-xl relative"
          >
            {/* CLOSE BUTTON */}
            <button
              onClick={() => setShowForm(false)}
              className="absolute top-2 right-3 text-xl font-bold"
            >
              ✖
            </button>

            <h2 className="text-2xl font-bold mb-4">🧾 Customer Details</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input name="name" type="text" placeholder="Full Name"
                onChange={handleChange} className="border p-3 rounded-lg" />

              <input name="email" type="email" placeholder="Email Address"
                onChange={handleChange} className="border p-3 rounded-lg" />

              <input name="phone" type="text" placeholder="Phone Number"
                onChange={handleChange} className="border p-3 rounded-lg" />

              <input name="guests" type="number" placeholder="Guests"
                onChange={handleChange} className="border p-3 rounded-lg" />

              <input name="checkIn" type="date"
                className="border p-3 rounded-lg"
                onChange={(e) => {
                  handleChange(e);
                  calculatePrice(e.target.value, form.checkOut, selectedRoom.price);
                }} />

              <input name="checkOut" type="date"
                className="border p-3 rounded-lg"
                onChange={(e) => {
                  handleChange(e);
                  calculatePrice(form.checkIn, e.target.value, selectedRoom.price);
                }} />
            </div>

            <p className="mt-4 text-xl font-bold">
              Total Price: <span className="text-green-600">₹ {totalAmount}</span>
            </p>

            <button
              onClick={handleContinue}
              className="w-full mt-5 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-500"
            >
              Continue to Payment
            </button>
          </motion.div>
        </motion.div>
      )}

      {/* PAYMENT POPUP */}
      {showPayment && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm flex justify-center items-center p-4 z-50"
        >
          <motion.div
            initial={{ scale: 0.7 }}
            animate={{ scale: 1 }}
            className="bg-white p-6 rounded-xl shadow-xl text-center w-full max-w-md"
          >
            <h2 className="text-2xl font-bold mb-4">💳 Pay & Confirm Booking</h2>

            <img
              src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=your_upi_id@okbank&am=${totalAmount}`}
              alt="QR Code"
              className="mx-auto border rounded-xl shadow-md"
            />

            <p className="text-lg mt-4">
              Amount: <strong>₹ {totalAmount}</strong>
            </p>

            <button
              onClick={handleSuccess}
              className="w-full mt-6 bg-green-600 text-white py-3 rounded-lg hover:bg-green-500"
            >
              Confirm Payment
            </button>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
