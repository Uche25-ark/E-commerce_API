import express from "express";
import { checkout } from "../controllers/orderController.js";

const router = express.Router({ mergeParams: true });

router.post("/:userId/checkout", checkout);

export default router;
