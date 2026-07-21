import express from "express";
import Table from "../models/Table.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const tables = await Table.find();
  res.json(tables);
});

router.post("/", async (req, res) => {
  const table = new Table(req.body);
  await table.save();
  res.status(201).json(table);
});

router.patch("/:id", async (req, res) => {
  const table = await Table.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(table);
});

router.delete("/:id", async (req, res) => {
  await Table.findByIdAndDelete(req.params.id);
  res.status(204).end();
});

export default router;
