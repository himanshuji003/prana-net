const express = require("express");
const router = express.Router();
const { createUser, getUsers,register,login } = require("../controllers/userController");

// router.post("/login",login);
router.post("/register",register);
router.post("/login",login);
router.post("/", createUser);
router.get("/", getUsers);

module.exports = router;
