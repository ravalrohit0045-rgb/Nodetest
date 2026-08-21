const mongoose=require('mongoose')


const facultyschema=new mongoose.Schema({

    name:{
        type:String,
        required:true
    },

    email:{
        type:String,
        required:true
    },

    password:{
        type:String,
        required:true
    }

})


const facultymodel=mongoose.model("faculty",facultyschema)


module.exports=facultymodel