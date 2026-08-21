const jwt = require("jsonwebtoken");


const auth = (req, res, next) => {

    try {

        const token = req.headers.authorization?.split(" ")[1];


        if (!token) {

            return res.status(401).send("Token required");

        }


        const data = jwt.verify(

            token,

            process.env.JWT_SECRET

        );


        req.user = data;


        next();

    } catch (err) {

        res.status(401).send("Invalid token");

    }

};


module.exports = auth;