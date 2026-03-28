import { Router } from "express";
import { createProduct, getProductById, getProductsByFilter, getProducts } from "../controllers/productController.js";

const router = Router();

router.post("/createproduct", createProduct);
router.get("/getproduct/:id", getProductById);
router.get("/getproductbyfilter", getProductsByFilter);
router.get("/getProducts", getProducts);
export default router;
