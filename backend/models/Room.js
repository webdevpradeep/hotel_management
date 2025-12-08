import mongoose from "mongoose";

const roomSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    price: {
      type: Number,
      required: true,
    },

    description: {
      type: String,
    },

    image: {
      type: String,
      default: "https://source.unsplash.com/800x600/?hotel-room",
    },

    size: { type: String },
    capacity: { type: String },
    bedType: { type: String },

    amenities: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true }
);

export default mongoose.model("Room", roomSchema);
