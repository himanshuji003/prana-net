const express = require("express");
const router = express.Router();
const { createUser, getUsers,register } = require("../controllers/userController");

// router.post("/login",login);
router.post("/register",register);
router.post("/", createUser);
router.get("/", getUsers);

module.exports = router;
