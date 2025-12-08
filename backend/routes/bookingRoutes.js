import express from "express";
import {
  createBooking,
  getUserBookings,
  getAllBookings,
  cancelBooking,
} from "../controllers/BookingController.js";

import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";

const router = express.Router();

// Create Booking (User)
router.post("/", protect, createBooking);

// User bookings
router.get("/my", protect, getUserBookings);

// Admin – all bookings
router.get("/all", protect, adminOnly, getAllBookings);

// Cancel user booking
router.delete("/:id", protect, cancelBooking);

export default router;
