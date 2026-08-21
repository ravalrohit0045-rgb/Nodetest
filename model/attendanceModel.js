const mongoose=require('mongoose')

const attendanceschema=new mongoose.Schema({

    facultyId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"faculty",
        required:true
    },

    username:{
        type:String,
        required:true
    },

    date:{
        type:String,
        required:true
    },

    status:{
        type:String,
        required:true
    }

})

const attendancemodel= mongoose.model("attendance",attendanceschema)

module.exports=attendancemodel