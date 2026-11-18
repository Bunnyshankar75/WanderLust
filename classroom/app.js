const express = require("express");
const app = express();
const users = require("./routes/users.js");
const posts = require("./routes/posts.js");
const cookieParser = require("cookie-parser");
const session = require("express-session");
const path = require("path");
const flash = require("connect-flash");



app.set("view engine", "ejs");
app.use(express.static("public"));

const sessionobj = {secret: "mysupersecretstring",
    resave: false,
    saveUninitialized: true,};

app.use(session(sessionobj));
app.use(flash());

app.get("/test", (req, res)=> {
    if(req.session.count) {
        req.session.count++;
    }
    else {
        req.session.count = 1;
    }
    res.send(`You have opened this website for ${req.session.count} times`);
})


//now there are some usecases for sessions
app.get("/name", (req, res)=> {
    let {name = "anonymous"} = req.query;
    req.session.name = name;
    if(req.session.name == "anonymous") {
        req.flash("invalid", "User is not registered!!!!");
    }
    else {
    req.flash("success", "User registered successfully!");
    }
    res.redirect("/anothername")
})


app.get("/anothername", (req, res)=> {
    res.locals.success = req.flash("success");
    res.locals.invalid = req.flash("invalid");
    res.render("page.ejs", { name: req.session.name });
})

// app.use(cookieParser("secretcode"));

// app.get("/getcookies", (req, res)=> {
//     res.cookie("greet", "Namaste");
//     res.cookie("madeIn", "India");
//     res.send("Some Cookies");
// })

// app.get("/", (req, res)=>{
//     console.log(req.cookies);
//     let {name = "anonymous"} = req.cookies;

//     res.send(`Namaste ${name}`);
// })

// app.get("/getsignedcookies", (req, res)=> {
//     res.cookie("color", "red", {signed: true});
//     res.cookie("madeIn", "India", {signed: true});
//     res.send("got signed cookies");
// })

// app.get("/verify", (req, res)=> {
//     console.log(req.signedCookies);
//     res.send("verified");
// })

// // These two are the express routers
// app.use("/users", users);
// app.use("/posts", posts);


app.listen(3000, ()=> {
    console.log("app is listening");
})

