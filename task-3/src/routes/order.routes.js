import { Router } from "express";
import {
  createOrder,
  getOrderAverageTotalByStatus,
  getOrders,
  getOrderStatsByStatus
} from "../controllers/order.controller.js";

const router = Router();

router.post("/orders", createOrder);
router.get("/orders", getOrders);
router.get("/orders/stats/status-count", getOrderStatsByStatus);
router.get("/orders/stats/status-avg-total", getOrderAverageTotalByStatus);

export default router;
