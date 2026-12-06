const express = require("express");
const router = express.Router();
const { createUser, getUsers,register,login,logout } = require("../controllers/userController");


router.post("/register",register);
router.post("/login",login);
router.post("/logout",logout);
router.post("/", createUser);
router.get("/", getUsers);

module.exports = router;
