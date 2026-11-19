const express = require("express");
const router = express.Router({mergeParams: true});


router.get("/signup", async(req, res)=> {
    res.render("../views/listings/usersrelated/signup.ejs");
})


module.exports = router;