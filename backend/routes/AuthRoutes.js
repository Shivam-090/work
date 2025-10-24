import express from "express";
import { registerUser, loginUser } from "../controllers/AuthController.js";

const router = express.Router();

// Register new admin or agent
router.post("/register", registerUser);

// Login
router.post("/login", loginUser);

export default router;
