import express from "express";
import AuthController from "../controllers/auth.controller.js";
import { protect } from "../middlewares/auth.js";

const router = express.Router();

// Public routes
router.post("/register", AuthController.register);
router.post("/login", AuthController.login);
router.post("/logout", AuthController.logout);

// Protected routes
router.get("/me", protect, AuthController.getMe);
router.post("/change-password", protect, AuthController.changePassword);
router.put("/profile", protect, AuthController.updateProfile);

export default router;
