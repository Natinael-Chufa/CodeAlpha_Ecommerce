import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { createCartController, getCartDataLoggedInUserController } from "../controllers/cartControllers.js";

const router = Router();

router.post("/create-cart",auth, createCartController);
router.get("/get-cart", auth, getCartDataLoggedInUserController);

export default router;