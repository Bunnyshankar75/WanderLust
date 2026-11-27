const mongoose = require("mongoose");
const {Schema} = mongoose;

const listingschema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    image: {
    filename: {
        type: String,
        default: "listingimage"
    },
    url: {
        type: String,
        default: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHRyYXZlbHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
        set: (v) => v === "" ?  "file:///C:/Users/Bunny%20Shankar/OneDrive/Desktop/Sigma%20-%209.0/Web%20dev/video-15-Spotify%20Clone%20CSS/card3img.jpeg" : v
    }
},
    // image: {
    //     type: String,
    //     default: "file:///C:/Users/Bunny%20Shankar/OneDrive/Desktop/Sigma%20-%209.0/Web%20dev/video-15-Spotify%20Clone%20CSS/card3img.jpeg",
    //     set: (v) => v === "" ?  "file:///C:/Users/Bunny%20Shankar/OneDrive/Desktop/Sigma%20-%209.0/Web%20dev/video-15-Spotify%20Clone%20CSS/card3img.jpeg" : v,
    // },
    price: {
        type: Number,
        required:true,
    },
    location: {
        type: String,
        required:true,
    },
    country: {
        type: String,
        required:true,
    },
    review: [
        {
            type: Schema.Types.ObjectId,
            ref: "Review",
        }
    ],
    owner: {
    type: Schema.Types.ObjectId,
    ref: "User",
    },
})

//now the model will be created
const Listing = mongoose.model("Listing", listingschema);
module.exports = Listing;