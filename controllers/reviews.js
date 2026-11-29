
const Review = require("../models/reviews.js");
const Listing = require("../models/listings.js");

// CREATE REVIEW
module.exports.createreview = async (req, res) => {
    let listing = await Listing.findById(req.params.id);

    let newReview = new Review(req.body.review);

    newReview.author = req.user._id;

    listing.review.push(newReview);

    await newReview.save();
    await listing.save();

    req.flash("success", "Review Created Successfully");

    res.redirect(`/listings/${listing._id}`);
};

// DELETE REVIEW
module.exports.destroyreview = async (req, res) => {
    let { id, reviewid } = req.params;

    await Listing.findByIdAndUpdate(id, {
        $pull: { review: reviewid }
    });

    await Review.deleteOne({ _id: reviewid });

    req.flash("success", "Review Deleted Successfully");

    res.redirect(`/listings/${id}`);
};

module.exports = module.exports;
