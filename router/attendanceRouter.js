const express = require("express");

const { add, showToday, showByDate} = require("../controller/attendanceController");

const auth = require("../middleware/auth");

const attendancerouter = express.Router();


attendancerouter.post("/add", auth, add);
attendancerouter.get("/today", auth, showToday);
attendancerouter.get("/date/:date", auth, showByDate);


module.exports = attendancerouter;