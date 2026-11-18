const express = require("express");
const router = express.Router();

router.get("", (req, res)=> {
    res.send("Get route to view posts");
})

router.get("/new", (req, res)=> {
    res.send("Get route to add new post");
})

router.post("/id", (req, res)=> {
    res.send("Post route to update post");
})

router.get("/show", (req, res)=> {
    res.send("get route to show post");
})

module.exports = router;