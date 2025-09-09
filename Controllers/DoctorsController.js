const mongoose = require('mongoose');
const DoctorModels = require('../Models/DoctorsSchema');

const DoctorCount = async (req, res) => {
    try {
        const count = await DoctorModels.countDocuments();
        res.json({ count });
    } catch (err) {
        res.status(500).json(err.message);
    }
};

const DoctorsDetails = async (req,res) => {
    try{
        const ShowDocDetails = await DoctorModels.find();
        res.json(ShowDocDetails);
    }catch(err){
        res.status(500).json(err.message);
    }
}

const DoctorDropDown = async(req,res) => {
    try{
        const DocDropDown = await DoctorModels.distinct("name");
        res.json(DocDropDown);
    }catch(err){
        res.status(500).json(err.message);
    }
}


module.exports = {DoctorCount,DoctorsDetails,DoctorDropDown};