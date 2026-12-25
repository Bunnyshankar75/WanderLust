const express = require("express");
const router = express.Router();

const wrapAsync = require("../utils/wrapasync.js");
const { joischema } = require("../schema.js");
const ExpressError = require("../utils/ExpressError.js");
const { loggedIn, isOwner } = require("../middleware.js");
const listingcontrollers = require("../controllers/listings.js");
const multer  = require('multer');
const { storage } = require("../cloudConfig.js");
// const upload = multer({ dest: 'uploads/' });
const upload = multer({storage}); //this is used to tell the multer to store the files in cloudinary

let validatelisting = (req, res, next) => {
    let { error } = joischema.validate(req.body);

    if(error) {
        let errmsg = error.details.map((el) => el.message).join(",");
        return next(new ExpressError(400, errmsg));
    }

    next();
};

// INDEX ROUTE
router.route("/")
.get(wrapAsync(listingcontrollers.index));

// NEW ROUTE
router.route("/new")
.get(loggedIn, listingcontrollers.createform)
.post(
    loggedIn,
    upload.single('listing[image]'),
    validatelisting,
    wrapAsync(listingcontrollers.createlisting)
);

// SHOW ROUTE
router.route("/:id")
.get(wrapAsync(listingcontrollers.showform))
.put(
    loggedIn,
    isOwner,
    upload.single('listing[image]'),
    validatelisting,
    wrapAsync(listingcontrollers.editlisting)
)
.delete(loggedIn, isOwner, wrapAsync(listingcontrollers.destroylisting));

// EDIT ROUTE
router.route("/:id/edit")
.get(loggedIn, isOwner, wrapAsync(listingcontrollers.editform));

module.exports = router;
