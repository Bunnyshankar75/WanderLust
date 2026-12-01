if (process.env.NODE_ENV !== "production") {
  require("dotenv").config();
}
// console.log(process.env.SECRET);

const express = require("express");
const app = express();
// getting-started.js
const mongoose = require('mongoose');
const Listing = require("./models/listings.js");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const path = require("path");
const wrapAsync = require("./utils/wrapasync.js");
const ExpressError = require("./utils/ExpressError.js");
const { joischema, reviewschema } = require("./schema.js");
const Review = require("./models/reviews.js");
const listings = require("./routes/listings.js");
const reviews = require("./routes/reviews.js");
const users = require("./routes/users.js")
const session = require("express-session")
const flash = require("connect-flash");
const User = require("./models/users.js");
const passport = require("passport");
const Localstrategy = require("passport-local");



app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "public")));


main().catch(err => console.log(err));


async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');
    console.log("connection successful");
    // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}

const sessionobj = {
    secret: "mysupersecretstring",
    resave: false,
    saveUninitialized: true,
    cookie: {
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000, //basically the time is give in milliseconds not in seconds
        //Date.now() also gives time in ms 
        maxAge:  7 * 24 * 60 * 60 * 1000,
        httpOnly: true
    }
};

app.use(session(sessionobj));
app.use(flash());

//write the passport authentication code after session because it uses session
app.use(passport.initialize());
app.use(passport.session());
passport.use(new Localstrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());//This is used to serialize user when session is established
passport.deserializeUser(User.deserializeUser());//This is to remove the user when session is finished

app.use((req, res, next)=> {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next();
})

// app.get("/demouser", async(req, res)=> {
//     let fakeuser = new User({
//         email: "newuser@gmail.com",
//         username: "newuser",
//     });

//     let registeruser = await User.register(fakeuser, "helloworld");
//     res.send(registeruser);
// })

app.get("/", (req, res) => {
    res.send("In the Home Page");
})

app.get("/testlistings", async (req, res) => {
    let samplelisting = new Listing({
        title: "My New Villa",
        description: "By the Beach",
        price: 1200,
        location: "French Street, Pondicherry",
        country: "India",
    })

    await samplelisting.save();

    res.send("Successful testing");
})

app.use("/listings", listings);
app.use("/listings/:id/reviews", reviews);
app.use("/users", users);

app.all("/{*splat}", (req, res, next) => {
    next(new ExpressError(404, "Page Not Found"));
});

// ERROR HANDLING BLOCK
app.use((err, req, res, next) => {
    let { statuscode = 500, message = "Something Went Wrong" } = err;
    // res.status(statuscode).send(message);
    res.status(statuscode).render("error.ejs", { err });
})

app.listen(8080, () => {
    console.log("App is listening");
})

// Express router concept is explained in the classroom folder
// Express router is used to structure the code instead of making the file bloat