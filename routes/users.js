
const express = require("express");
const router = express.Router();

const passport = require("passport");
const wrapAsync = require("../utils/wrapasync.js");

const usercontroller = require("../controllers/users.js");

// SIGNUP ROUTES
router.route("/signup")
.get(usercontroller.signupform)
.post(wrapAsync(usercontroller.signup));

// LOGIN ROUTES
router.route("/login")
.get(usercontroller.loginform)
.post(
    passport.authenticate("local", {
        failureRedirect: "/users/login",
        failureFlash: true
    }),
    usercontroller.login
);

// LOGOUT ROUTE
router.route("/logout")
.get(usercontroller.logout);

module.exports = router;
