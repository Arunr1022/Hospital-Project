const mongoose = require('mongoose');

const HospitalStaffModel = new mongoose.Schema({
    name : String,
    role : String,
    department : String,
    experience : Number,
    shift : String,
    contact : Number
});

const HospitalStaffSchema = mongoose.model("HospitalStaffModel",HospitalStaffModel);

module.exports=HospitalStaffSchema;