import express from "express";
import Bill from "../models/Bill.js";
import Order from "../models/Order.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const bills = await Bill.find().populate({
    path: "order",
    populate: "table items.menuItem",
  });
  res.json(bills);
});

router.post("/", async (req, res) => {
  const { orderId, taxRate = 0.1 } = req.body;
  const order = await Order.findById(orderId).populate("items.menuItem");
  if (!order) return res.status(404).json({ message: "Order not found" });

  const subtotal = order.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const tax = subtotal * taxRate;
  const total = subtotal + tax;

  const bill = new Bill({
    order: order._id,
    subtotal,
    tax,
    total,
    paid: false,
  });
  await bill.save();

  res.status(201).json(bill);
});

router.patch("/:id/pay", async (req, res) => {
  const bill = await Bill.findByIdAndUpdate(
    req.params.id,
    { paid: true },
    { new: true },
  );
  res.json(bill);
});

export default router;
