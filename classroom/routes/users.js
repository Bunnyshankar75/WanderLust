const express = require("express");
const router = express.Router();

router.get("", (req, res)=> {
    res.send("Get route to view users");
})

router.get("/new", (req, res)=> {
    res.send("Get route to add new user");
})

router.post("/id", (req, res)=> {
    res.send("Post route to update user");
})

router.get("/show", (req, res)=> {
    res.send("get route to show user");
})

module.exports = router;