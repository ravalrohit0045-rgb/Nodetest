require("dotenv").config();
const express=require('express')


const db=require('./config/db')

const facultyRouter=require('./router/facultyRouter')
const attendanceRouter=require('./router/attendanceRouter')

const app = express()

app.use(express.json())


db()


app.use("/faculty",facultyRouter)

app.use("/attendance",attendanceRouter)


app.listen(9545, ()=>{

    console.log("server is started")

})