// import React from "react";
// import { Link } from "react-router";
// import { FaCheckCircle } from "react-icons/fa";
// import rooms from "../data/rooms"
// export default function Home() {
//   return (
//     <div className="w-full">

//       {/* HERO BANNER */}
//       <div
//         // className="w-full h-[80vh] bg-cover bg-center flex items-center justify-center text-white relative"
//         // style={{
//         //   backgroundImage:
//         //     "url('https://www.pixelstalk.net/wp-content/uploads/images1/Best-Room-Pictures-Free.jpg')",
//         // }}
//       >
//         <div  className="w-full h-[80vh] bg-cover bg-center flex items-center justify-center text-white relative"
//         style={{
//           backgroundImage:
//             "url('https://tse3.mm.bing.net/th/id/OIP.fNs1I9ePjswseYFh09G9JwHaHa?cb=ucfimg2&ucfimg=1&w=1600&h=1600&rs=1&pid=ImgDetMain&o=7&rm=3')",
//         }}>

        

//         <div className="text-center relative z-10">
//           <h1 className="text-5xl md:text-6xl font-bold">
//             Welcome to <span className="text-yellow-400">HotelPro Luxury</span>
//           </h1>
//           <p className="mt-4 text-xl">
//             Premium Rooms • Best Facilities • Luxury Experience
//           </p>

//           <Link
//             to="/rooms"
//             className="mt-6 inline-block px-8 py-3 bg-yellow-500 text-black font-semibold rounded-lg hover:bg-yellow-400"
//           >
//             Book Your Stay
//           </Link>
//           </div>
//         </div>
//       </div>

//       {/* QUICK SECTIONS NAVIGATION */}
//       <div className="flex justify-center gap-6 mt-8 text-lg font-semibold">
//         <Link to="/rooms" className="hover:text-yellow-500">Rooms</Link>
//         <Link to="/booking" className="hover:text-yellow-500">Book Now</Link>
//         <Link to="/offers" className="hover:text-yellow-500">Offers</Link>
//         <Link to="/gallery" className="hover:text-yellow-500">Gallery</Link>
//       </div>

//       {/* ROOMS PREVIEW */}
//       <div className="max-w-6xl mx-auto px-6 mt-16">
//         <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
//           <FaCheckCircle className="text-green-500" /> Featured Rooms
//         </h2>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {(rooms).map((rooms) => (
//             <div key={rooms.id} className="bg-white shadow-lg rounded-xl">
//               <img
//                 src={rooms.img}
//                 className="h-48 w-full object-cover rounded-t-xl"
//                 alt=""
//               />
//               <div className="p-4">
//                 <h3 className="text-xl font-semibold">{rooms.title}</h3>
//                 <p className="text-gray-600">₹ {rooms.price} / night</p>

//                 <Link
//                   to={`/booking/${rooms.id}`}
//                   className="mt-3 inline-block w-full bg-yellow-500 text-black py-2 rounded-lg text-center hover:bg-yellow-400"
//                 >
//                   Book Now
//                 </Link>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* OFFERS SECTION */}
//       <div className="max-w-6xl mx-auto px-6 mt-20">
//         <h2 className="text-3xl font-bold mb-6">Special Offers</h2>
//         <div className="grid md:grid-cols-2 gap-8">

//           <div className="bg-yellow-500 p-6 rounded-xl shadow-lg">
//             <h3 className="text-2xl font-bold">20% Off on First Booking</h3>
//             <p className="text-black mt-2">
//               Make your first reservation and enjoy exclusive discount.
//             </p>
//           </div>

//           <div className="bg-blue-600 p-6 rounded-xl text-white shadow-lg">
//             <h3 className="text-2xl font-bold">Get Free Breakfast</h3>
//             <p className="mt-2">Book 2 nights and enjoy delicious breakfast free.</p>
//           </div>

//         </div>
//       </div>

//       {/* GALLERY SECTION */}
//       <div className="max-w-7xl mx-auto px-6 mt-20">
//         <h2 className="text-3xl font-bold mb-6">Gallery</h2>

//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//           {[
//             "https://tse3.mm.bing.net/th/id/OIP.ccJpMj9amfoW99DMnwbiUAHaEK?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
//             "https://tse3.mm.bing.net/th/id/OIP._wWBhadST5_hNFScl2NbSAHaFj?cb=ucfimg2&ucfimg=1&w=550&h=412&rs=1&pid=ImgDetMain&o=7&rm=3",
//             "https://i.pinimg.com/originals/32/b2/25/32b2254426448125dea4b971843775bb.jpg",
//             "https://tse2.mm.bing.net/th/id/OIP.ZOh7PIxm4Ls9k_i23BC9ggHaEo?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
//             "https://tse2.mm.bing.net/th/id/OIP.U7uXUKRH_YklE0EEL6YtZgHaE8?cb=ucfimg2&ucfimg=1&w=960&h=640&rs=1&pid=ImgDetMain&o=7&rm=3",
//             "https://tse3.mm.bing.net/th/id/OIP.yoLj0JD7MyzN9Gf66s3e4wHaEo?cb=ucfimg2&pid=ImgDet&ucfimg=1&w=474&h=296&rs=1&o=7&rm=3",
//             "https://tse1.mm.bing.net/th/id/OIP.G1rAH63SdC5tNsL6oxeoKQHaEs?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
//             "https://s3-ap-southeast-1.amazonaws.com/atap-main/gallery-full/87b4c449-a615-462f-adb7-503ff5d8db1e/puchong-3-storey-terraced-house.jpg",
//           ].map((img, i) => (
//             <img
//               key={i}
//               src={img}
//               className="h-40 w-full object-cover rounded-lg shadow-md hover:scale-105 transition"
//             />
//           ))}
//         </div>
//       </div>

//       {/* SECTION SPACING */}
//       <div className="h-20"></div>
//     </div>
//   );
// }

// // ROOM DATA
// // const rooms = [
// //   { id: 1, title: "Deluxe Room", price: 2500, img: "https://i.imgur.com/WxNkK8N.jpg" },
// //   { id: 2, title: "Luxury Suite", price: 4500, img: "https://i.imgur.com/kX2D6Zt.jpg" },
// //   { id: 3, title: "Family Room", price: 3500, img: "https://i.imgur.com/A3Z6tah.jpg" }
// // ];




import React from "react";
import { Link, useNavigate } from "react-router";
import { FaCheckCircle } from "react-icons/fa";
import rooms from "../data/rooms";

export default function Home() {
  const navigate = useNavigate();

  // Mouse Glow Handler
  const handleMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--x", `${x}px`);
    card.style.setProperty("--y", `${y}px`);
  };

  return (
    <div className="w-full">

      {/* HERO SECTION */}
      <div
        className="w-full h-[85vh] bg-cover bg-center flex items-center justify-center text-white relative"
        style={{
          backgroundImage:
            "url('https://tse3.mm.bing.net/th/id/OIP.fNs1I9ePjswseYFh09G9JwHaHa?rs=1&pid=ImgDetMain')",
        }}
      >
        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/40"></div>

        <div className="text-center relative z-10 px-4">
          <h1 className="text-5xl md:text-6xl font-bold drop-shadow-xl">
            Welcome to <span className="text-yellow-400">HotelPro Luxury</span>
          </h1>
          <p className="mt-4 text-xl drop-shadow-md">
            Premium Rooms • Best Facilities • Luxury Experience
          </p>

          <Link
            to="/rooms"
            className="mt-6 inline-block px-8 py-3 bg-yellow-500 text-black font-semibold rounded-lg hover:bg-yellow-400 transition"
          >
            Book Your Stay
          </Link>
        </div>
      </div>

      {/* TOP NAV LINKS */}
      <div className="flex justify-center gap-6 mt-8 text-lg font-semibold">
        <Link to="/rooms" className="hover:text-yellow-500">Rooms</Link>
        <Link to="/booking" className="hover:text-yellow-500">Book Now</Link>
        <Link to="/offers" className="hover:text-yellow-500">Offers</Link>
        <Link to="/gallery" className="hover:text-yellow-500">Gallery</Link>
      </div>


      {/* ABOUT SECTION (Attractive) */}
      <div className="max-w-6xl mx-auto px-6 mt-20 grid md:grid-cols-2 gap-10">
        <div>
          <h2 className="text-4xl font-bold mb-4">About <span className="text-yellow-500">HotelPro</span></h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            Experience world-class luxury and premium comfort at HotelPro.
            Our rooms are designed with elegance and modern amenities to
            provide an unforgettable stay for our guests.
          </p>

          <ul className="mt-6 space-y-3 text-lg">
            <li className="flex items-center gap-2"><FaCheckCircle className="text-green-500" /> 24/7 Room Service</li>
            <li className="flex items-center gap-2"><FaCheckCircle className="text-green-500" /> Luxury Interiors</li>
            <li className="flex items-center gap-2"><FaCheckCircle className="text-green-500" /> Prime Location</li>
            <li className="flex items-center gap-2"><FaCheckCircle className="text-green-500" /> Professional Staff</li>
          </ul>
        </div>

        <img
          src="https://tse3.mm.bing.net/th/id/OIP._wWBhadST5_hNFScl2NbSAHaFj?rs=1&pid=ImgDetMain"
          className="rounded-2xl shadow-xl hover:scale-105 transition"
          alt=""
        />
      </div>

      {/* FEATURED ROOMS */}
      <div className="max-w-6xl mx-auto px-6 mt-20">
        <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
          <FaCheckCircle className="text-green-500" /> Featured Rooms
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {rooms.map((rooms) => (
            <div key={rooms.id} className="bg-white shadow-lg rounded-xl hover:scale-[1.03] transition">
              <img
                src={rooms.img}
                className="h-48 w-full object-cover rounded-t-xl"
                alt=""
              />
              <div className="p-4">
                <h3 className="text-xl font-semibold">{rooms.title}</h3>
                <p className="text-gray-600">₹ {rooms.price} / night</p>

                <Link
                  to={`/booking/${rooms.id}`}
                  className="mt-3 inline-block w-full bg-yellow-500 text-black py-2 rounded-lg text-center hover:bg-yellow-400"
                >
                  Book Now
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* OFFERS SECTION */}
      {/* <div className="max-w-6xl mx-auto px-6 mt-20">
        <h2 className="text-3xl font-bold mb-6">Special Offers</h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-yellow-500 p-6 rounded-xl shadow-lg hover:scale-105 transition">
            <h3 className="text-2xl font-bold">20% Off on First Booking</h3>
            <p className="text-black mt-2">
              Make your first reservation and enjoy exclusive discount.
            </p>
          </div>

          <div className="bg-blue-600 p-6 rounded-xl text-white shadow-lg hover:scale-105 transition">
            <h3 className="text-2xl font-bold">Free Breakfast Offer</h3>
            <p className="mt-2">Book 2 nights and enjoy delicious breakfast free.</p>
          </div>
        </div>
      </div> */}



{/* OFFERS SECTION (Premium Animated) */}
<div className="max-w-7xl mx-auto px-6 mt-24">
      <h2 className="text-4xl font-bold mb-10 text-center">
        ✨ Special <span className="text-yellow-500">Offers</span>
      </h2>

      <div className="grid md:grid-cols-2 gap-10">

        {/* CARD 1 */}
        <div
          onClick={() => navigate("/offer-first-booking")}
          onMouseMove={handleMove}
          className="relative group rounded-2xl overflow-hidden shadow-xl cursor-pointer"
        >
          <img
            src="https://hotelcastillo.in/wp-content/uploads/2015/07/1641980239553618-1.jpg"
            className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
          />

          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition"></div>

          <div className="absolute bottom-6 left-6 text-white">
            <h3 className="text-3xl font-bold">20% OFF on First Booking</h3>
            <p className="mt-2 text-lg">Enjoy premium comfort at a discounted price.</p>

            <button className="mt-4 px-6 py-2 bg-yellow-500 text-black font-semibold rounded-lg hover:bg-yellow-400 transition">
              Grab Offer
            </button>
          </div>

          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition pointer-events-none"
            style={{
              background:
                "radial-gradient(circle at var(--x) var(--y), rgba(255,255,255,0.25), transparent 40%)",
            }}
          />
        </div>


        {/* CARD 2 */}
        <div
          onClick={() => navigate("/offer-breakfast")}
          onMouseMove={handleMove}
          className="relative group rounded-2xl overflow-hidden shadow-xl cursor-pointer"
        >
          <img
            src="https://tse2.mm.bing.net/th/id/OIP.XERhy3EJAlVGgUHLxGZD2QHaFN?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3andelahotels.com/new/images/com_osgallery/gal-2/original/luxuryb1513628DE1-2E0E-ED8B-7A96-C075A4140C54.jpg"
            className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
          />

          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition"></div>

          <div className="absolute bottom-6 left-6 text-white">
            <h3 className="text-3xl font-bold">Free Breakfast Offer</h3>
            <p className="mt-2 text-lg">Book 2 nights and enjoy free breakfast.</p>

            <button className="mt-4 px-6 py-2 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-400 transition">
              Claim Now
            </button>
          </div>

          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition pointer-events-none"
            style={{
              background:
                "radial-gradient(circle at var(--x) var(--y), rgba(255,255,255,0.25), transparent 40%)",
            }}
          />
        </div>

      </div>
    </div>


      {/* GALLERY SECTION */}
      <div className="max-w-7xl mx-auto px-6 mt-20">
        <h2 className="text-3xl font-bold mb-6">Gallery</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            "https://tse3.mm.bing.net/th/id/OIP.ccJpMj9amfoW99DMnwbiUAHaEK?rs=1&pid=ImgDetMain",
            "https://tse3.mm.bing.net/th/id/OIP._wWBhadST5_hNFScl2NbSAHaFj?rs=1&pid=ImgDetMain",
            "https://i.pinimg.com/originals/32/b2/25/32b2254426448125dea4b971843775bb.jpg",
            "https://tse2.mm.bing.net/th/id/OIP.ZOh7PIxm4Ls9k_i23BC9ggHaEo?rs=1&pid=ImgDetMain",
            "https://tse2.mm.bing.net/th/id/OIP.U7uXUKRH_YklE0EEL6YtZgHaE8?rs=1&pid=ImgDetMain",
            "https://tse3.mm.bing.net/th/id/OIP.yoLj0JD7MyzN9Gf66s3e4wHaEo?rs=1&pid=ImgDetMain",
            "https://tse1.mm.bing.net/th/id/OIP.G1rAH63SdC5tNsL6oxeoKQHaEs?rs=1&pid=ImgDetMain",
            "https://s3-ap-southeast-1.amazonaws.com/atap-main/gallery-full/87b4c449-a615-462f-adb7-503ff5d8db1e/puchong-3-storey-terraced-house.jpg",
          ].map((img, i) => (
            <img
              key={i}
              src={img}
              className="h-40 w-full object-cover rounded-lg shadow-md hover:scale-105 transition"
            />
          ))}
        </div>
      </div>

      <div className="h-20"></div>
    </div>
  );
}



