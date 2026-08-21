const express = require("express");


const { add,login} = require("../controller/facultyController");

const facultyrouter = express.Router();


facultyrouter.post("/add", add);
facultyrouter.post("/login", login);


module.exports = facultyrouter;