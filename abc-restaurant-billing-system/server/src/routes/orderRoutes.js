import express from "express";
import Order from "../models/Order.js";
import MenuItem from "../models/MenuItem.js";
import Table from "../models/Table.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const orders = await Order.find()
    .populate("table")
    .populate("items.menuItem");
  res.json(orders);
});

router.post("/", async (req, res) => {
  const { tableId, items } = req.body;
  const table = await Table.findById(tableId);
  if (!table) return res.status(404).json({ message: "Table not found" });

  const orderItems = await Promise.all(
    items.map(async (item) => {
      const menuItem = await MenuItem.findById(item.menuItemId);
      return {
        menuItem: menuItem._id,
        quantity: item.quantity,
        price: menuItem.price,
      };
    }),
  );

  const total = orderItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const order = new Order({ table: table._id, items: orderItems, total });
  await order.save();

  table.status = "occupied";
  await table.save();

  res.status(201).json(order);
});

router.patch("/:id", async (req, res) => {
  const order = await Order.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(order);
});

router.delete("/:id", async (req, res) => {
  await Order.findByIdAndDelete(req.params.id);
  res.status(204).end();
});

export default router;
