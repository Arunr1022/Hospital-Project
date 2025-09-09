const mongoose = require('mongoose');

const OPModel = new mongoose.Schema({
    name: String,
    age: String,
    gender: String,
    doctor: String,
    department: String,
    visitDate: String,
    condition: String,
    contact : Number
});

const OPSchema = mongoose.model("OPModel",OPModel);

module.exports=OPSchema;