const mongoose = require('mongoose');

const BloodGroupModel = new mongoose.Schema({
    bloodGroups : String,
    units : Number
});

const BloodGroupSchema = mongoose.model("BloodGroupModel",BloodGroupModel);

module.exports = BloodGroupSchema;