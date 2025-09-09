const mongoose = require('mongoose');

const DoctorsModel = new mongoose.Schema({
    name : String,
    department : String,
    availability : {
        days : [String],
        timing : String
    },
    contact : Number
});

const DoctorsSchema = mongoose.model("DoctorsModel",DoctorsModel);

module.exports=DoctorsSchema;