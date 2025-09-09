const mongoose = require('mongoose');

const AppointmentModel = new mongoose.Schema({
    name : String,
    doctor : String,
    date : String,
    timing : String,
    status : String,
    Condition : String,
    Contact : Number,
    gender:String,
    age:Number
});

const AppoinmentSchema = mongoose.model("AppointmentModel",AppointmentModel);

module.exports=AppoinmentSchema;