import mongoose from "mongoose";
import { Category } from "../models/category.model.js";
import { Product } from "../models/product.model.js";

export const createProduct = async (req, res) => {
  try {
    const { title, price, category } = req.body;

    if (!title || price === undefined || !category) {
      return res.status(400).json({ message: "title, price, category majburiy" });
    }

    if (Number.isNaN(Number(price))) {
      return res.status(400).json({ message: "price raqam bo'lishi kerak" });
    }

    if (!mongoose.Types.ObjectId.isValid(category)) {
      return res.status(400).json({ message: "Noto'g'ri category id" });
    }

    const categoryExists = await Category.findById(category);
    if (!categoryExists) {
      return res.status(404).json({ message: "Category topilmadi" });
    }

    const product = await Product.create({
      title,
      price: Number(price),
      category
    });

    const populated = await product.populate("category");
    return res.status(201).json(populated);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getProducts = async (_req, res) => {
  try {
    const products = await Product.find()
      .populate("category")
      .sort({ createdAt: -1 });
    return res.json(products);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
