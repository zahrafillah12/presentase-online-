import express from "express";
import { createAttendance, getHistory, getSummary } from "../controllers/attendanceController.js";
const router = express.Router();

router.post("/", createAttendance);
router.get("/history/:user_id", getHistory);
router.get("/summary/:user_id", getSummary);

export default router;
