import express from "express";
import { getOverview, createSnapshot } from "../controllers/infrastructureController.js";

const router = express.Router();

router.get("/overview", getOverview);
router.post("/snapshot", createSnapshot);

export default router;
