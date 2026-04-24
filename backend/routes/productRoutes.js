import express from "express";
import {
    createdProductsController,
    allProductsController,
    getProductByIdController,
} from "../controllers/productController.js";
import { auth } from "../controllers/userControllers.js";

const router = express.Router();

router.get("/products", allProductsController);
router.get("/product/:productId", getProductByIdController);
router.post("/create-products", auth, createdProductsController);

export default router;