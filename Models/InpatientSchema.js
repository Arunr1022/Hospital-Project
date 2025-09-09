const mongoose = require('mongoose');

const InpatientModel = new mongoose.Schema({
    name : String,
    age : Number,
    gender : String,
    admissionDate : String,
    department : String,
    roomNo : String,
    doctor : String,
    condition : String,
    contact : Number
});

const InpatientSchema = mongoose.model("InpatientModel",InpatientModel);

module.exports=InpatientSchema;