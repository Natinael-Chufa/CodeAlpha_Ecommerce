import express from "express";
import {
    registerController,
    loginController,
    profileController,
    allUserController,
    auth,
} from "../controllers/userControllers.js";

const router = express.Router();

router.post("/register", registerController);
router.post("/login", loginController);
router.get("/profile", auth, profileController);
router.get("/all-users", auth, allUserController); 

export default router;