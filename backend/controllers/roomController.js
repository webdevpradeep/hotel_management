import Room from "../models/Room.js";

// ------------------------------------
// CREATE ROOM (Admin Only)
// ------------------------------------
export const createRoom = async (req, res) => {
  try {
    const room = new Room(req.body);
    await room.save();

    return res.status(201).json({
      success: true,
      message: "Room created successfully",
      room,
    });
  } catch (error) {
    console.log("Create Room Error:", error);
    return res.status(500).json({
      success: false,
      message: "Error creating room",
    });
  }
};

// ------------------------------------
// GET ALL ROOMS
// ------------------------------------
export const getAllRooms = async (req, res) => {
  try {
    const rooms = await Room.find();
    return res.status(200).json({ success: true, rooms });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error fetching rooms",
    });
  }
};

// ------------------------------------
// GET SINGLE ROOM
// ------------------------------------
export const getRoomById = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);

    if (!room) {
      return res.status(404).json({
        success: false,
        message: "Room not found",
      });
    }

    return res.status(200).json({ success: true, room });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error fetching room",
    });
  }
};

// ------------------------------------
// UPDATE ROOM (Admin Only)
// ------------------------------------
export const updateRoom = async (req, res) => {
  try {
    const room = await Room.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!room) {
      return res.status(404).json({
        success: false,
        message: "Room not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Room updated successfully",
      room,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error updating room",
    });
  }
};

// ------------------------------------
// DELETE ROOM (Admin Only)
// ------------------------------------
export const deleteRoom = async (req, res) => {
  try {
    const room = await Room.findByIdAndDelete(req.params.id);

    if (!room) {
      return res.status(404).json({
        success: false,
        message: "Room not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Room deleted successfully",
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error deleting room",
    });
  }
};
