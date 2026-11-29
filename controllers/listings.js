const Listing = require("../models/listings.js");

module.exports.index = async (req, res) => {
    let allListings = await Listing.find({});
    res.render("listings/listing.ejs", { allListings });
}

module.exports.createform = (req, res) => {
    res.render("listings/newlisting.ejs");
}

module.exports.createlisting = async (req, res, next) => {
    
        // throw new Error("Testing error handler");
        // if(!req.body.listing) {
        //     return next( new ExpressError(400, "Send valid data for listing"));

        // }
        // let result = joischema.validate(req.body);
        // console.log(result);
        // if(result.error) {
        //     return next(new ExpressError(400, result.error));
        // }
        let { title, description, price, location, country, image } = req.body.listing;

    let sample = new Listing({
        title: title,
        description: description,
        price: price,
        location: location,
        country: country,
        image: {
            filename: "listingImage",
            url: image ||  'https://images.unsplash.com/photo-1518684079-3c830dcef090?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZHViYWl8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60'

        },
        owner: req.user.id,
    
    })
    await sample.save();
    req.flash("success", "New Listing Created");
    res.redirect("/listings");
    
}

module.exports.showform = async(req, res)=> {
    let {id} = req.params;
    let listing = await Listing.findById(id)
    .populate({
        path: "review",
        populate: {
            path: "author"
        }
    })
    .populate("owner");
    if(!listing) {
        req.flash("error", "The Listing You Requested Does Not Exist");
        res.redirect("/listings");
    }else {
    res.render("listings/show.ejs", {listing})
    }
}

module.exports.editform = async(req, res)=> {
    let {id} = req.params;
    let listing = await Listing.findById(id);
    res.render("listings/update.ejs", {listing});
};

module.exports.editlisting =  async(req, res)=> {
    let {id} = req.params;
    await Listing.findByIdAndUpdate(id, req.body.listing);
    req.flash("success", "Listing Edited Successfully");
    res.redirect("/listings");
};


module.exports.destroylisting = async(req, res)=> {
    let {id} = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success", "Listing Deleted Successfully");
    res.redirect("/listings");
}