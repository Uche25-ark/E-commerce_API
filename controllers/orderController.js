import Cart from "../models/Cart.js";
import Order from "../models/Order.js";

// Checkout cart
export const checkout = async (req, res) => {
  const cart = await Cart.findOne({ userId: req.params.userId }).populate("items.productId");
  if (!cart) return res.status(404).json({ message: "Cart not found" });

  const total = cart.items.reduce((sum, item) => sum + item.quantity * item.productId.price, 0);
  const order = await Order.create({
    userId: req.params.userId,
    items: cart.items,
    total,
    status: "completed"
  });

  // Clear cart after checkout
  cart.items = [];
  await cart.save();

  res.status(201).json(order);
};
