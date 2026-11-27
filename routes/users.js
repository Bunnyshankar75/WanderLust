const express = require("express");
const router = express.Router({mergeParams: true});
const User = require("../models/users.js")
const wrapAsync = require("../utils/wrapasync.js");
const passport = require("passport");

// This code is for signup


router.get("/signup", async(req, res)=> {
    res.render("../views/listings/usersrelated/signup.ejs");
})


router.post("/signup", async(req, res)=> { //you used try-catch to redirect to the signup page so no need of wrapasync
    try {
    let {username, email, password} = req.body;
    const newUser = new User({email, username});
    const registeredUser = await User.register(newUser, password);
    console.log(registeredUser);
    req.login(registeredUser, (err)=> {
        if(err) {
            return next(err);
        }
    req.flash("success", "Welcome to Wanderlust");
    res.redirect("/listings");
    })
    }
    catch(err) {
        req.flash("error", err.message);
        res.redirect("/users/signup");
    }
}) 

//this code is for login 


router.get("/login", (req, res)=> {
    res.render("../views/listings/usersrelated/login.ejs");
})


router.post("/login",
     passport.authenticate('local', { failureRedirect: '/users/login', failureFlash: true }),
     async(req, res)=> {
    req.flash("success", "Welcome back to WanderLust");
    res.redirect("/listings");
})


//this code is for logout
router.get("/logout", (req, res, next)=> {
    req.logout((err)=> {
        if(err) {
            return next(err);
        }
        req.flash("success", "Successfully LoggedOut");
        res.redirect("/listings");
    })
})


module.exports = router;