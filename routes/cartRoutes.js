import express from "express";
import { getCart, addToCart, removeFromCart } from "../controllers/cartController.js";

const router = express.Router({ mergeParams: true });

router.get("/:userId", getCart);
router.post("/:userId", addToCart);
router.delete("/:userId", removeFromCart);



export default router;
