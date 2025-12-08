import { Routes, Route } from 'react-router'; // ✔ correct import
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Rooms from './pages/Rooms';
import Booking from './pages/Booking';
import Dashboard from './pages/AdminDashboard';
import Offer1 from './pages/Offer1';
import Offer2 from './pages/Offer2';
import Gallery from './pages/Gallery';
import BookNow from './pages/BookNow';

export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/rooms" element={<Rooms />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/admin" element={<Dashboard />} />

        <Route path="/offer-first-booking" element={<Offer1 />} />
        <Route path="/offer-breakfast" element={<Offer2 />} />

        <Route path="/booknow" element={<BookNow />} />
        <Route path="gallery" element={<Gallery />} />
      </Routes>

      <Footer />
    </>
  );
}
