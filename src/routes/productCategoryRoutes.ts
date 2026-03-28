import { Router } from "express";
import { assignCategoryToProduct, getProductCategories } from "../controllers/productCategoryController.js";

const router = Router();

router.post("/link", assignCategoryToProduct);
router.get("/product-info/:id", getProductCategories);

export default router;