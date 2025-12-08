import React, { useState } from 'react';
import {
  FaTimes,
  FaStar,
  FaWifi,
  FaBath,
  FaTv,
  FaSnowflake,
} from 'react-icons/fa';

export default function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [mainImage, setMainImage] = useState('');

  const roomImages = [
    {
      img: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?fm=jpg&q=60&w=3000',
      title: 'Luxury Deluxe Room',
      price: '₹3500 / Night',
      rating: 4.8,
      short: 'King-size bed with balcony view',
      description:
        'Experience premium comfort with balcony view, king-size bed, decorative lighting and cozy ambience.',
      extraImages: [
        'https://media.designcafe.com/wp-content/uploads/2021/12/10111814/bedroom-with-balcony-design.jpg',
        'https://i.pinimg.com/736x/cf/19/49/cf194933c5ae902c4eaf77b490b1585b.jpg',
      ],
      facilities: [
        { icon: <FaWifi />, name: 'Wi-Fi' },
        { icon: <FaBath />, name: 'Bath Tub' },
        { icon: <FaTv />, name: 'Smart TV' },
        { icon: <FaSnowflake />, name: 'AC' },
      ],
    },
    {
      img: 'https://s3-ap-southeast-1.amazonaws.com/atap-main/gallery-full/87b4c449-a615-462f-adb7-503ff5d8db1e/puchong-3-storey-terraced-house.jpg',
      title: 'Royal Suite',
      price: '₹3800 / Night',
      rating: 5.0,
      short: 'Top-class room with premium services.',
      description:
        'Royal suite with luxurious sofa, minibar, big window view and stylish lighting setup.',
      extraImages: [
        'https://media.designcafe.com/wp-content/uploads/2021/12/10111814/bedroom-with-balcony-design.jpg',
        'https://i.pinimg.com/736x/cf/19/49/cf194933c5ae902c4eaf77b490b1585b.jpg',
      ],
      facilities: [
        { icon: <FaWifi />, name: 'Wi-Fi' },
        { icon: <FaBath />, name: 'Jacuzzi' },
        { icon: <FaTv />, name: '4K TV' },
        { icon: <FaSnowflake />, name: 'AC' },
      ],
    },
    {
      img: 'https://tse3.mm.bing.net/th/id/OIP.ccJpMj9amfoW99DMnwbiUAHaEK?rs=1&pid=ImgDetMain',
      title: 'Royal Suite',
      price: '₹4800 / Night',
      rating: 5.0,
      short: 'A luxurious room with premium comfort.',
      description:
        'Royal suite with luxurious sofa, minibar, big window view and stylish lighting setup.',
      extraImages: [
        'https://media.designcafe.com/wp-content/uploads/2021/12/10111814/bedroom-with-balcony-design.jpg',
        'https://i.pinimg.com/736x/cf/19/49/cf194933c5ae902c4eaf77b490b1585b.jpg',
      ],
      facilities: [
        { icon: <FaWifi />, name: 'Wi-Fi' },
        { icon: <FaBath />, name: 'Jacuzzi' },
        { icon: <FaTv />, name: '4K TV' },
        { icon: <FaSnowflake />, name: 'AC' },
      ],
    },
    {
      img: 'https://tse3.mm.bing.net/th/id/OIP._wWBhadST5_hNFScl2NbSAHaFj?rs=1&pid=ImgDetMain',
      title: 'Royal Suite',
      price: '₹5500 / Night',
      rating: 5.0,
      short: 'Premium luxury suite with balcony view',
      description:
        'Royal suite with luxurious sofa, minibar, big window view and stylish lighting setup.',
      extraImages: [
        'https://media.designcafe.com/wp-content/uploads/2021/12/10111814/bedroom-with-balcony-design.jpg',
        'https://i.pinimg.com/736x/cf/19/49/cf194933c5ae902c4eaf77b490b1585b.jpg',
      ],
      facilities: [
        { icon: <FaWifi />, name: 'Wi-Fi' },
        { icon: <FaBath />, name: 'Jacuzzi' },
        { icon: <FaTv />, name: '4K TV' },
        { icon: <FaSnowflake />, name: 'AC' },
      ],
    },
    {
      img: 'https://i.pinimg.com/originals/32/b2/25/32b2254426448125dea4b971843775bb.jpg',
      title: 'Royal Suite',
      price: '₹6000 / Night',
      rating: 5.0,
      short: 'Perfect for families with extra space.',
      description:
        'Royal suite with luxurious sofa, minibar, big window view and stylish lighting setup.',
      extraImages: [
        'https://media.designcafe.com/wp-content/uploads/2021/12/10111814/bedroom-with-balcony-design.jpg',
        'https://i.pinimg.com/736x/cf/19/49/cf194933c5ae902c4eaf77b490b1585b.jpg',
      ],
      facilities: [
        { icon: <FaWifi />, name: 'Wi-Fi' },
        { icon: <FaBath />, name: 'Jacuzzi' },
        { icon: <FaTv />, name: '4K TV' },
        { icon: <FaSnowflake />, name: 'AC' },
      ],
    },
    {
      img: 'https://tse2.mm.bing.net/th/id/OIP.ZOh7PIxm4Ls9k_i23BC9ggHaEo?rs=1&pid=ImgDetMain',
      title: 'Royal Suite',
      price: '₹5200 / Night',
      rating: 5.0,
      short: 'King-size bed with balcony view',
      description:
        'Royal suite with luxurious sofa, minibar, big window view and stylish lighting setup.',
      extraImages: [
        'https://media.designcafe.com/wp-content/uploads/2021/12/10111814/bedroom-with-balcony-design.jpg',
        'https://i.pinimg.com/736x/cf/19/49/cf194933c5ae902c4eaf77b490b1585b.jpg',
      ],
      facilities: [
        { icon: <FaWifi />, name: 'Wi-Fi' },
        { icon: <FaBath />, name: 'Jacuzzi' },
        { icon: <FaTv />, name: '4K TV' },
        { icon: <FaSnowflake />, name: 'AC' },
      ],
    },
    {
      img: 'https://tse2.mm.bing.net/th/id/OIP.U7uXUKRH_YklE0EEL6YtZgHaE8?rs=1&pid=ImgDetMain',
      title: 'Royal Suite',
      price: '₹6500 / Night',
      rating: 5.0,
      short: 'Top-class room with premium services.',
      description:
        'Royal suite with luxurious sofa, minibar, big window view and stylish lighting setup.',
      extraImages: [
        'https://media.designcafe.com/wp-content/uploads/2021/12/10111814/bedroom-with-balcony-design.jpg',
        'https://i.pinimg.com/736x/cf/19/49/cf194933c5ae902c4eaf77b490b1585b.jpg',
      ],
      facilities: [
        { icon: <FaWifi />, name: 'Wi-Fi' },
        { icon: <FaBath />, name: 'Jacuzzi' },
        { icon: <FaTv />, name: '4K TV' },
        { icon: <FaSnowflake />, name: 'AC' },
      ],
    },
    {
      img: 'https://tse3.mm.bing.net/th/id/OIP.yoLj0JD7MyzN9Gf66s3e4wHaEo?rs=1&pid=ImgDetMain',
      title: 'Royal Suite',
      price: '₹3200 / Night',
      rating: 5.0,
      short: 'Perfect for families with extra space.',
      description:
        'Royal suite with luxurious sofa, minibar, big window view and stylish lighting setup.',
      extraImages: [
        'https://media.designcafe.com/wp-content/uploads/2021/12/10111814/bedroom-with-balcony-design.jpg',
        'https://i.pinimg.com/736x/cf/19/49/cf194933c5ae902c4eaf77b490b1585b.jpg',
      ],
      facilities: [
        { icon: <FaWifi />, name: 'Wi-Fi' },
        { icon: <FaBath />, name: 'Jacuzzi' },
        { icon: <FaTv />, name: '4K TV' },
        { icon: <FaSnowflake />, name: 'AC' },
      ],
    },
    {
      img: 'https://cdn.pixabay.com/photo/2018/10/28/12/37/bedroom-3778695_1280.jpg',
      title: 'Royal Suite',
      price: '₹7000 / Night',
      rating: 5.0,
      short: 'Premium luxury suite with balcony view',
      description:
        'Royal suite with luxurious sofa, minibar, big window view and stylish lighting setup.',
      extraImages: [
        'https://media.designcafe.com/wp-content/uploads/2021/12/10111814/bedroom-with-balcony-design.jpg',
        'https://i.pinimg.com/736x/cf/19/49/cf194933c5ae902c4eaf77b490b1585b.jpg',
      ],
      facilities: [
        { icon: <FaWifi />, name: 'Wi-Fi' },
        { icon: <FaBath />, name: 'Jacuzzi' },
        { icon: <FaTv />, name: '4K TV' },
        { icon: <FaSnowflake />, name: 'AC' },
      ],
    },
  ];

  const openDrawer = (i) => {
    setSelectedIndex(i);
    setMainImage(roomImages[i].img);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 pt-24 pb-10">
      <h2 className="text-4xl font-extrabold mb-8 text-center tracking-wide bg-gradient-to-r from-yellow-400 to-orange-600 bg-clip-text text-transparent">
        Room Gallery
      </h2>

      {/* GRID CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {roomImages.map((item, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl shadow-xl overflow-hidden hover:scale-105 transition cursor-pointer"
            onClick={() => openDrawer(i)}
          >
            <img src={item.img} alt="" className="h-56 w-full object-cover" />
            <div className="p-5">
              <h3 className="text-2xl font-bold text-gray-900">{item.title}</h3>
              <p className="text-lg text-orange-600 font-semibold">
                {item.price}
              </p>

              {/* Rating */}
              <div className="flex items-center gap-1 mt-2 text-yellow-500 text-xl">
                {[...Array(5)].map((_, idx) => (
                  <FaStar
                    key={idx}
                    className={
                      idx < Math.round(item.rating) ? '' : 'text-gray-300'
                    }
                  />
                ))}
                <span className="text-gray-700 text-lg ml-2">
                  {item.rating}
                </span>
              </div>

              <p className="text-gray-600 mt-2">{item.short}</p>
            </div>
          </div>
        ))}
      </div>

      {/* DRAWER AS PAGE SECTION */}
      {selectedIndex !== null && (
        <div className="fixed right-0 top-0 h-full w-full md:w-[560px] bg-white shadow-2xl p-6 overflow-y-auto rounded-l-3xl animate-slideRight z-50">
          <button
            className="absolute top-5 right-6 text-3xl text-gray-700 hover:text-black hover:scale-125 transition"
            onClick={() => setSelectedIndex(null)}
          >
            <FaTimes />
          </button>

          {/* MAIN IMAGE */}
          <img
            src={mainImage}
            className="w-full h-72 object-cover rounded-2xl shadow-xl transition"
            alt="room"
          />

          {/* THUMBNAIL SLIDER */}
          <div className="grid grid-cols-4 gap-3 mt-4">
            {[
              roomImages[selectedIndex].img,
              ...roomImages[selectedIndex].extraImages,
            ].map((im, idx) => (
              <img
                key={idx}
                src={im}
                onClick={() => setMainImage(im)}
                className="h-20 w-full object-cover rounded-xl cursor-pointer hover:scale-105 border-2 border-transparent hover:border-orange-500 transition"
              />
            ))}
          </div>

          {/* DETAILS */}
          <h2 className="text-3xl font-extrabold mt-6">
            {roomImages[selectedIndex].title}
          </h2>
          <p className="text-xl font-semibold text-orange-600 mt-1">
            {roomImages[selectedIndex].price}
          </p>
          <p className="mt-4 text-gray-700 leading-relaxed">
            {roomImages[selectedIndex].description}
          </p>

          <h3 className="mt-6 font-semibold text-lg">Facilities</h3>
          <div className="grid grid-cols-2 gap-3 mt-2">
            {roomImages[selectedIndex].facilities.map((f, i) => (
              <div
                key={i}
                className="flex items-center gap-2 bg-gray-100 p-3 rounded-lg shadow-sm"
              >
                <span className="text-orange-600 text-lg">{f.icon}</span>
                {f.name}
              </div>
            ))}
          </div>

          <button className="mt-6 bg-gradient-to-r from-orange-500 to-yellow-500 text-white text-lg font-bold w-full py-3 rounded-2xl shadow-xl">
            Book Now
          </button>
        </div>
      )}
    </div>
  );
}
