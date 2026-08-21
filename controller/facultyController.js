const facultymodel = require("../model/facultyModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


const add = async (req, res) => {

    try {

        const { name, email, password } = req.body;
        const hashpassword = await bcrypt.hash(password, 10);
        const data = await facultymodel.create({

            name: name,
            email: email,

            password: hashpassword

        });

        res.status(201).json({

            message: "Faculty added successfully",

            info: data

        });

    } catch (err) {

        res.status(404).json({

            message: err.message

        });

    }

};


const login = async (req, res) => {

    try {

        const { email, password } = req.body;

        const data = await facultymodel.findOne({ email: email });

        if (!data) {

            return res.send("Email not exist");

        }


        const check = await bcrypt.compare(password, data.password);


        if (!check) {

            return res.send("Password mismatch");

        }


        const payload = {

            id: data._id,

            email: data.email

        };


        const token = jwt.sign(

            payload,

            process.env.JWT_SECRET

        );


        res.status(200).json({

            message: "Login successfully",

            token: token

        });

    } catch (err) {

        res.status(404).json({

            message: err.message

        });

    }

};


module.exports = {

    add,

    login

};