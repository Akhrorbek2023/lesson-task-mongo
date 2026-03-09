import { Order } from "../models/order.model.js";

export const createOrder = async (req, res) => {
  try {
    const { customer, status, total, itemsCount } = req.body;

    if (!customer || !status || total === undefined || itemsCount === undefined) {
      return res.status(400).json({ message: "customer, status, total, itemsCount majburiy" });
    }

    if (Number.isNaN(Number(total)) || Number.isNaN(Number(itemsCount))) {
      return res.status(400).json({ message: "total va itemsCount raqam bo'lishi kerak" });
    }

    const order = await Order.create({
      customer,
      status,
      total: Number(total),
      itemsCount: Number(itemsCount)
    });

    return res.status(201).json(order);
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }
    return res.status(500).json({ message: error.message });
  }
};

export const getOrders = async (_req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    return res.json(orders);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getOrderStatsByStatus = async (_req, res) => {
  try {
    const stats = await Order.aggregate([
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    return res.json(stats);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getOrderAverageTotalByStatus = async (_req, res) => {
  try {
    const stats = await Order.aggregate([
      {
        $group: {
          _id: "$status",
          avgTotal: { $avg: "$total" }
        }
      },
      {
        $project: {
          _id: 1,
          avgTotal: { $round: ["$avgTotal", 2] }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    return res.json(stats);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
