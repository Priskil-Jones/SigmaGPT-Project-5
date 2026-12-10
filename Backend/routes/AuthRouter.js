import express from "express";
import { login, signup } from "../controllers/AuthController.js";
import { loginValidation, signupValidation } from "../middlewares/AuthValidation.js";
const router = express.Router();


router.post("/login", loginValidation, login);

router.post("/signup", signupValidation, signup);

export default router;