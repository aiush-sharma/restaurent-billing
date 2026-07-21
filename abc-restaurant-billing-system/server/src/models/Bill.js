import mongoose from "mongoose";

const billSchema = new mongoose.Schema({
  order: { type: mongoose.Schema.Types.ObjectId, ref: "Order", required: true },
  subtotal: { type: Number, required: true },
  tax: { type: Number, required: true },
  total: { type: Number, required: true },
  paid: { type: Boolean, default: false },
  issuedAt: { type: Date, default: Date.now },
});

export default mongoose.model("Bill", billSchema);
