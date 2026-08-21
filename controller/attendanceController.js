const attendancemodel = require("../model/attendanceModel");

const add = async (req, res) => {

    try {

        const {username, status } = req.body;

        const today=new Date().toISOString().split("T")[0];


        const data = await attendancemodel.create({

            facultyId: req.user.id,

            username:username,

            date:today,

            status:status

        });


        res.status(201).json({

            message: "Attendance marked successfully",

            info: data

        });

    } catch (err) {

        res.status(404).json({

            message: err.message

        });

    }

};


const showToday = async (req, res) => {

    try {

        const today = new Date().toISOString().split("T")[0];


        const data = await attendancemodel.find({

            date: today

        });


        res.status(200).json({

            message: "Today's attendance",

            info: data

        });

    } catch (err) {

        res.status(404).json({

            message: err.message

        });

    }

};


const showByDate = async (req, res) => {

    try {

        const date = req.params.date;


        const data = await attendancemodel.find({

            date: date

        });


        res.status(200).json({

            message: "Attendance by date",

            info: data

        });

    } catch (err) {

        res.status(404).json({

            message: err.message

        });

    }

};


module.exports = {

    add,

    showToday,

    showByDate

};