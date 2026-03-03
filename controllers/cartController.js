import Cart from "../models/Cart.js";

// Get cart by userId
export const getCart = async (req, res) => {
  const cart = await Cart.findOne({ userId: req.params.userId }).populate("items.productId");
  if (!cart) return res.status(404).json({ message: "Cart not found" });
  res.json(cart);
};

// Add item to cart
export const addToCart = async (req, res) => {
  const { productId, quantity } = req.body;
  let cart = await Cart.findOne({ userId: req.params.userId });
  
  if (!cart) {
    cart = await Cart.create({ userId: req.params.userId, items: [{ productId, quantity }] });
  } else {
    const itemIndex = cart.items.findIndex(item => item.productId == productId);
    if (itemIndex > -1) cart.items[itemIndex].quantity += quantity;
    else cart.items.push({ productId, quantity });
    await cart.save();
  }
  res.json(cart);
};

// Remove item from cart
export const removeFromCart = async (req, res) => {
  const { productId } = req.body;
  const cart = await Cart.findOne({ userId: req.params.userId });
  if (!cart) return res.status(404).json({ message: "Cart not found" });

  cart.items = cart.items.filter(item => item.productId != productId);
  await cart.save();
  res.json(cart);
};
