import React, { useState } from "react";
import { motion } from "framer-motion";

export default function Offer2() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [success, setSuccess] = useState(false);

  const images = [
    "https://wallpaperaccess.com/full/1306006.jpg",
    "https://wallpaperaccess.com/full/3759135.jpg",
    "https://images2.alphacoders.com/102/thumb-1920-1026657.jpg",
    "https://tse1.mm.bing.net/th/id/OIP.utDL4hVQJC1OqBCh1ojWkAHaHi?cb=ucfimg2&ucfimg=1&w=615&h=626&rs=1&pid=ImgDetMain&o=7&rm=3",
    "https://thumbs.dreamstime.com/z/healthy-breakfast-vegetable-salad-food-47681223.jpg",
    "https://a-static.besthdwallpaper.com/healthy-abundant-breakfast-with-bread-fruits-vegetables-nuts-coffee-wallpaper-2560x1440-98882_51.jpg",
    "https://a-static.besthdwallpaper.com/healthy-breakfast-of-wheat-bread-sunny-side-up-egg-and-vegetables-wallpaper-2560x2048-99173_33.jpg",
    "https://thumbs.dreamstime.com/b/full-american-breakfast-isolated-white-305380767.jpg",
    "https://thumbs.dreamstime.com/z/hearty-breakfast-scrambled-eggs-sausage-generative-ai-classic-european-orange-juice-table-realistic-illustration-270673159.jpg?w=992",
    "https://georgesmarket.com/wp-content/uploads/2017/05/breakfast-main.gif",
    "https://thumbs.dreamstime.com/b/plate-scrambled-eggs-bacon-toast-side-fruit-generative-ai-279116719.jpg",
    "https://static.vecteezy.com/system/resources/previews/040/153/418/large_2x/ai-generated-breakfast-set-fried-eggs-bacon-pancakes-avocado-and-orange-juice-generative-ai-photo.jpg"
  ];

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.phone) {
      alert("Please fill all details!");
      return;
    }

    setSuccess(true);
    setTimeout(() => setSuccess(false), 2500);
    setSelectedImage(null);
  };

  return (
    <div className="p-6 md:p-12 max-w-6xl mx-auto relative">

      {/* SUCCESS POPUP */}
      {success && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="fixed top-5 right-5 bg-green-600 text-white px-8 py-4 rounded-xl shadow-2xl text-lg font-semibold"
        >
          ⭐ Offer Successfully Claimed!
        </motion.div>
      )}

      {/* HEADER — Attractive Glassmorphic Panel */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white p-8 rounded-2xl shadow-xl mb-10 backdrop-blur-xl"
      >
        <h1 className="text-4xl font-extrabold drop-shadow-xl">
          🍳 Free Breakfast Offer
        </h1>
        <p className="text-lg mt-2 opacity-90">
          Choose your favorite room and get <span className="font-bold">2-Night Stay + Free Breakfast</span>.
        </p>
      </motion.div>

      {/* IMAGE GRID — Larger, Animated, Clean */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {images.map((img, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="rounded-2xl shadow-lg overflow-hidden bg-white"
          >
            <img
              src={img}
              className="w-full h-64 object-cover hover:scale-110 transition-all duration-500"
              alt="Offer"
            />

            <div className="p-4 text-center">
              <button
                onClick={() => setSelectedImage(img)}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white py-3 rounded-lg text-lg font-semibold shadow-md hover:opacity-90 transition"
              >
                Claim Now
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* FORM POPUP — PREMIUM UI */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-50 flex justify-center items-center backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.7 }}
            animate={{ scale: 1 }}
            className="bg-white p-8 rounded-2xl shadow-2xl w-96"
          >
            <h2 className="text-3xl font-extrabold mb-4 text-gray-800">
              🧾 Claim Offer
            </h2>

            <input
              name="name"
              type="text"
              placeholder="Full Name"
              onChange={handleChange}
              className="border w-full p-3 mb-3 rounded-lg bg-gray-50"
            />

            <input
              name="email"
              type="email"
              placeholder="Email Address"
              onChange={handleChange}
              className="border w-full p-3 mb-3 rounded-lg bg-gray-50"
            />

            <input
              name="phone"
              type="text"
              placeholder="Phone Number"
              onChange={handleChange}
              className="border w-full p-3 mb-3 rounded-lg bg-gray-50"
            />

            <div className="flex gap-3 mt-5">
              <button
                onClick={handleSubmit}
                className="w-1/2 bg-green-600 text-white py-2 rounded-lg shadow-lg hover:bg-green-500"
              >
                Submit
              </button>

              <button
                onClick={() => setSelectedImage(null)}
                className="w-1/2 bg-red-500 text-white py-2 rounded-lg shadow-lg hover:bg-red-400"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}

    </div>
  );
}
