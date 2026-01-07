const express = require("express");
const router = express.Router();
const User = require("../Models/UserModel.js");
const passport = require("passport");

const userController = require("../controllers/users.js");

// SignUp Route
router.post("/signup", wrapAsync(userController.signup));

// Login Route
router.get("/login", userController.renderLoginForm);

router.post(
    "/api/auth/register", 
    saveRedirectUrl,
    passport.authenticate("local", { 
    failureFlash: true, 
    }),
);

router.get("/logout", userController.logout);

module.exports = router;