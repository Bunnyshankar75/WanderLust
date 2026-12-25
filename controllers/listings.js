
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });

const Listing = require("../models/listings.js");

module.exports.index = async (req, res) => {
    let allListings = await Listing.find({});
    res.render("listings/listing.ejs", { allListings });
};

module.exports.createform = (req, res) => {
    res.render("listings/newlisting.ejs");
};

module.exports.createlisting = async (req, res) => {
    let response = await geocodingClient
        .forwardGeocode({
            query: req.body.listing.location,
            limit: 1,
        })
        .send();

    const feature = response.body.features[0];

    if (!feature) {
        req.flash("error", "Could not find that location. Please enter a valid location.");
        return res.redirect("/listings/new");
    }

    let { title, description, price, location, country } = req.body.listing;

    let newListing = new Listing({
        title,
        description,
        price,
        location,
        country,
        image: {
            filename: req.file.filename,
            url: req.file.path
        },
        owner: req.user.id,
        geometry: feature.geometry
    });

    await newListing.save();

    req.flash("success", "New Listing Created");
    res.redirect("/listings");
};

module.exports.showform = async (req, res) => {
    let { id } = req.params;

    let listing = await Listing.findById(id)
        .populate({
            path: "reviews",
            populate: {
                path: "author"
            }
        })
        .populate("owner");

    if (!listing) {
        req.flash("error", "The Listing You Requested Does Not Exist");
        return res.redirect("/listings");
    }

    res.render("listings/show.ejs", {
        listing,
        currUser: req.user
    });
};

module.exports.editform = async (req, res) => {
    let { id } = req.params;
    let listing = await Listing.findById(id);

    res.render("listings/update.ejs", { listing });
};

module.exports.editlisting = async (req, res) => {
    let { id } = req.params;

    let updatedListing = {
        ...req.body.listing
    };

    if (req.file) {
        updatedListing.image = {
            filename: req.file.filename,
            url: req.file.path
        };
    }

    await Listing.findByIdAndUpdate(id, updatedListing);

    req.flash("success", "Listing Edited Successfully");
    res.redirect(`/listings/${id}`);
};

module.exports.destroylisting = async (req, res) => {
    let { id } = req.params;

    await Listing.findByIdAndDelete(id);

    req.flash("success", "Listing Deleted Successfully");
    res.redirect("/listings");
};
