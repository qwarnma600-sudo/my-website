const express = require("express");
const router = express.Router();
const { placeOrder, getAllOrders } = require("../controllers/orderController");
const { adminOnly } = require("../middleware/auth");

// آرڈر بک کرنے کا راستہ
router.post("/place", placeOrder);

// سارے آرڈرز دیکھنے کا راستہ (صرف ایڈمن دیکھ سکتا ہے)
router.get("/all", adminOnly, getAllOrders);

module.exports = router;