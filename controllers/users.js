
const User = require("../models/users.js");

// SIGNUP FORM
module.exports.signupform = (req, res) => {
    res.render("../views/listings/usersrelated/signup.ejs");
};

// SIGNUP
module.exports.signup = async (req, res, next) => {
    try {
        let { username, email, password } = req.body;

        const newUser = new User({ email, username });

        const registeredUser = await User.register(newUser, password);

        req.login(registeredUser, (err) => {
            if(err) {
                return next(err);
            }

            req.flash("success", "Welcome to Wanderlust");
            res.redirect("/listings");
        });
    }
    catch(err) {
        req.flash("error", err.message);
        res.redirect("/users/signup");
    }
};

// LOGIN FORM
module.exports.loginform = (req, res) => {
    res.render("../views/listings/usersrelated/login.ejs");
};

// LOGIN
module.exports.login = async (req, res) => {
    req.flash("success", "Welcome back to WanderLust");
    res.redirect("/listings");
};

// LOGOUT
module.exports.logout = (req, res, next) => {
    req.logout((err) => {
        if(err) {
            return next(err);
        }

        req.flash("success", "Successfully LoggedOut");
        res.redirect("/listings");
    });
};
