const Listing = require("./models/listings.js");
const Review = require("./models/reviews.js");


let loggedIn = (req, res, next) => {
    if(!req.isAuthenticated()) {
        req.flash("error", "Please Login");
        return res.redirect("/users/login");
    }
    next();
}



const isOwner = async (req, res, next) => {
    let { id } = req.params;
    let listing = await Listing.findById(id);

    if (!listing.owner.equals(res.locals.currUser._id)) {
        req.flash("error", "You are not the owner!");
        return res.redirect(`/listings/${id}`);
    }

    next();
};


const isReviewAuthor = async(req, res, next) => {
    let {id, reviewid} = req.params;
    let review = await Review.findById(reviewid);

    if(!req.user) {
        req.flash("error", "You are not logged in");
        return res.redirect(`/listings/${id}`);
    }

    if(!review) {
        req.flash("error", "Review does not exist");
        return res.redirect(`/listings/${id}`);
    }

    if (!review.author || !review.author.equals(req.user._id)) {
    req.flash("error", "You are not the author of this review!");
    return res.redirect(`/listings/${id}`);
}

    next();
}
module.exports = {loggedIn, isOwner, isReviewAuthor};