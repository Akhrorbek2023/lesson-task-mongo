import { Router } from "express";
import {
  createCategory,
  getCategories,
  getCategoryProducts
} from "../controllers/category.controller.js";

const router = Router();

router.post("/categories", createCategory);
router.get("/categories", getCategories);
router.get("/categories/:id/products", getCategoryProducts);

export default router;
