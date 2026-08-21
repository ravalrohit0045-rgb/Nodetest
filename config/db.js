const mongoose = require("mongoose");


const db = () => {

    mongoose.connect("mongodb://localhost:27017/attendance");

    const db = mongoose.connection;


    db.on("connected", () => {

        console.log("MongoDB Connected");

    });


    db.on("error", (err) => {

        console.log("MongoDB Error:", err);

    });


    db.on("disconnected", () => {

        console.log("MongoDB Disconnected");

    });

};


module.exports = db;