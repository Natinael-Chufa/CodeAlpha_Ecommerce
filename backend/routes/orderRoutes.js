import express from "express";
import {
    createOrderController,
    getAllOrderLoggedInUserController,
    getOrderByIdLoggedInUserController,
    getAllOrdersController,
    updateOrderStatusController,
} from "../controllers/orderController.js";
import { auth } from "../controllers/userControllers.js";

const router = express.Router();

router.post("/create-order", auth, createOrderController);
router.get("/my-orders", auth, getAllOrderLoggedInUserController);
router.get("/my-order/:orderId", auth, getOrderByIdLoggedInUserController);

router.get("/orders", auth, getAllOrdersController);
router.put("/order/:orderId/status", auth, updateOrderStatusController);

export default router;