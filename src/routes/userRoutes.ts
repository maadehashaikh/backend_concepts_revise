import { Router } from "express";
import { createUserWithProfile, getUserWithProfile } from "../controllers/userController.js";

const router = Router();

router.post("/createuserwithprofile", createUserWithProfile);
router.get("/getuserwithprofile", getUserWithProfile)

export default router;
