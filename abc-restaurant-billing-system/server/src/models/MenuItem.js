import mongoose from "mongoose";

const menuItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  price: { type: Number, required: true },
  category: { type: String, default: "General" },
  available: { type: Boolean, default: true },
});

export default mongoose.model("MenuItem", menuItemSchema);
