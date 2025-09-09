const mongoose = require('mongoose');

const BloodGroupsSchema = new mongoose.Schema({
    name: String,
    age: Number,
    gender: String,
    bloodgroup: String,
    contactNumber: Number,
    email: String,
    location: String,
    lastDonationDate: String,
    medicalConditions: String
});

const BloodGroupModel = mongoose.model("BloodGroupsSchema", BloodGroupsSchema);

module.exports = BloodGroupModel;