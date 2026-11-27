const express = require("express");
const router = express.Router({mergeParams: true});
const Listing = require("../models/listings.js");
const wrapAsync = require("../utils/wrapasync.js");
const ExpressError = require("../utils/ExpressError.js");
const {joischema, reviewschema} = require("../schema.js");
const Review = require("../models/reviews.js");
const {loggedIn, isReviewAuthor} = require("../middleware.js");


let validatereview = (req, res, next) => {
    let {error} = reviewschema.validate(req.body);
    if(error) {
        let errmsg = error.details.map((el) => el.message).join(",");
        return next(new ExpressError(400, errmsg));
    }
    else {
        next();
    }
}


//This is post request to store reviews in database
router.post("", validatereview, loggedIn, wrapAsync(async(req, res) => {

    console.log("Request body:", req.body);

    let listing = await Listing.findById(req.params.id);
    console.log("Listing found:", listing);

    let newReview = new Review(req.body.review);

    newReview.author = req.user._id;

    listing.review.push(newReview);

    await newReview.save();
    console.log("Review saved:", newReview);

    await listing.save();
    req.flash("success", "Review Created Successfully");

    res.redirect(`/listings/${listing._id}`);
}))

//DELETE ROUTE FOR REVIEWS
// THE FOLLOWING STEPS ARE NEEDED TO DELETE A REVIEW :
// 1.FIND THE LISTING ID AND DELETE THE REVIEW IN THAT LISTING
// 2.FIND THE REVIEW IN REVIEW COLLECTION AND DELETE IT 
// 3.REDIRECT THE USER TO THE SAME PAGE

router.delete("/:reviewid", isReviewAuthor, async(req, res) => {
    let {id, reviewid} = req.params;
    await Listing.findByIdAndUpdate(id, {
        $pull: {review: reviewid}
    })
    await Review.deleteOne({_id: reviewid}); 
    req.flash("success", "Review Deleted Successfully");
    res.redirect(`/listings/${id}`);
})

module.exports = router;