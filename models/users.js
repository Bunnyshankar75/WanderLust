const mongoose = require("mongoose");
const {Schema} = mongoose;
const passportlocalmongoose = require("passport-local-mongoose").default;

const userschema = new Schema ({
    email: {
        type: String, 
        required: true,
    }
})

userschema.plugin(passportlocalmongoose);

const User = mongoose.model("User", userschema);

module.exports = User;