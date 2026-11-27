const mongoose = require("mongoose");
const initdata = require("./data.js");
const Listing = require("../models/listings.js");

main().catch(err => console.log(err));


async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');
    console.log("connection successful");
  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}

const initdb = async() => {
    await Listing.deleteMany({});
    // console.log(initdata.data);
    initData.data = initData.data.map((obj) => ({
  ...obj,
  owner: '6b005395fb4a627a326e4bff', // Replace with a valid User _id from your database
}));
    await Listing.insertMany(initdata.data);
    console.log("data added successfully");
}

initdb();