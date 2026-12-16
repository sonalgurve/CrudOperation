const mongoose = require("mongoose");
const studentSchema = new mongoose.Schema({
    fname:{
        type:String,
        require: true
    },
    lname:{
        type:String,
        require: true
    },
    email:{
        type:String,
        require: true
    },
    phone:{
        type:String,
        require: true
    },
    address:{
        type:String,
        require: true
    },
})
const student = mongoose.model("students", studentSchema);
module.exports= student;