const mongoose = require("mongoose");
const {Schema} = mongoose;

const reviewschema = new Schema({
    comment: {
        type: String,
    }, 
    rating: {
        type: Number, 
        min: 1, 
        max: 5
    },
    createdat: {
        type: Date, 
        default: Date.now
    }, 
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }, 
})

const Review = mongoose.model("Review", reviewschema);
module.exports = Review;