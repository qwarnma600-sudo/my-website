const express = require("express");
const router = express.Router();
const { registerUser, loginUser, makeAdmin } = require("../controllers/userController");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.put("/make-admin/:id", makeAdmin); // یہ نیا راستہ ہے

module.exports = router;