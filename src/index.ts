import express from "express";
import { PrismaClient } from "@prisma/client";
import userRouter from "./routes/userRoutes.js";
import productRouter from "./routes/productRoutes.js"
import categoryRouter from "./routes/categoryRoutes.js"
import productCategory from "./routes/productCategoryRoutes.js"

const app = express();
const prisma = new PrismaClient();
const PORT = 3000;

app.use(express.json());

app.use("/api/users", userRouter);
app.use('/api/product', productRouter)
app.use('/api/category', categoryRouter)
app.use("/api/productcategory", productCategory)

app.get('/', (req, res) => {
  res.send(`Server is Up and Running! 🚀`)
})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})

export { prisma };