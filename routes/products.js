import express from "express";
import {
  createProduct,
  getProducts,
  getProductById,
  getProductByUrl,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";
import { verifyToken } from "../middleware/auth.js";
import {
  validateProductCreate,
  validateProductUpdate,
  validateProductId,
  handleValidationErrors,
} from "../middleware/validation.js";

const router = express.Router();

router.get("/", getProducts);
router.get(
  "/id/:id",
  validateProductId,
  handleValidationErrors,
  getProductById,
);
router.get("/slug/:url", getProductByUrl);

router.post(
  "/",
  verifyToken,
  validateProductCreate,
  handleValidationErrors,
  createProduct,
);
router.put(
  "/:id",
  verifyToken,
  validateProductId,
  validateProductUpdate,
  handleValidationErrors,
  updateProduct,
);
router.delete(
  "/:id",
  verifyToken,
  validateProductId,
  handleValidationErrors,
  deleteProduct,
);

export default router;
