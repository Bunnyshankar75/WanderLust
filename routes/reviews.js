const express = require("express");
const router = express.Router({ mergeParams: true });

const wrapAsync = require("../utils/wrapasync.js");
const ExpressError = require("../utils/ExpressError.js");
const { reviewschema } = require("../schema.js");
const { loggedIn, isReviewAuthor } = require("../middleware.js");

const reviewcontroller = require("../controllers/reviews.js");

// REVIEW VALIDATION MIDDLEWARE
let validatereview = (req, res, next) => {
    let { error } = reviewschema.validate(req.body);

    if(error) {
        let errmsg = error.details.map((el) => el.message).join(",");
        return next(new ExpressError(400, errmsg));
    }

    next();
};

// CREATE REVIEW ROUTE
router.route("/")
.post(loggedIn, validatereview, wrapAsync(reviewcontroller.createreview));

// DELETE REVIEW ROUTE
router.route("/:reviewid")
.delete(loggedIn, isReviewAuthor, wrapAsync(reviewcontroller.destroyreview));

module.exports = router;
