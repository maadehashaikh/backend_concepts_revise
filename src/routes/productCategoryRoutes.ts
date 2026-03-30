import { Router } from "express";
import { assignCategoryToProduct, getProductCategories } from "../controllers/productCategoryController.js";
import { exportExcel } from "../controllers/exportExcelController.js";
const router = Router();

router.post("/link", assignCategoryToProduct);
router.get("/product-info/:id", getProductCategories);
router.get("/export-excel", exportExcel);

export default router;