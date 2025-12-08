import Booking from "../models/Booking.js";
import Room from "../models/Room.js";

// ------------------------------------
// CREATE BOOKING (User)
// ------------------------------------
export const createBooking = async (req, res) => {
  try {
    const { roomId, checkIn, checkOut, guests } = req.body;

    const room = await Room.findById(roomId);

    if (!room) {
      return res.status(404).json({
        success: false,
        message: "Room not found",
      });
    }

    const booking = new Booking({
      userId: req.user.id,
      roomId,
      checkIn,
      checkOut,
      guests,
    });

    await booking.save();

    return res.status(201).json({
      success: true,
      message: "Room booked successfully",
      booking,
    });

  } catch (error) {
    console.log("Booking Error:", error);
    return res.status(500).json({
      success: false,
      message: "Error booking room",
    });
  }
};

// ------------------------------------
// GET USER BOOKINGS
// ------------------------------------
export const getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user.id }).populate("roomId");

    return res.status(200).json({
      success: true,
      bookings,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error fetching bookings",
    });
  }
};

// ------------------------------------
// GET ALL BOOKINGS (Admin Only)
// ------------------------------------
export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().populate("roomId").populate("userId");

    return res.status(200).json({
      success: true,
      bookings,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error fetching all bookings",
    });
  }
};

// ------------------------------------
// CANCEL BOOKING
// ------------------------------------
export const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found or unauthorized",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Booking cancelled successfully",
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error cancelling booking",
    });
  }
};
