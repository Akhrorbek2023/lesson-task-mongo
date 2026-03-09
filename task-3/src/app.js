import express from "express";
import categoryRoutes from "./routes/category.routes.js";
import productRoutes from "./routes/product.routes.js";
import orderRoutes from "./routes/order.routes.js";

const app = express();

app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ message: "API ishlayapti" });
});

app.use(categoryRoutes);
app.use(productRoutes);
app.use(orderRoutes);

export default app;
