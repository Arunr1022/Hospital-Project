const BloodGroupModel = require('../Models/BloodGroupSchema');

const findallrecords = async(req,res) => {
    try{
        const findallDetails = await BloodGroupModel.find();
        res.status(200).json(findallDetails);
    }catch(err){
        res.status(500).json(err.message);
    }
};

const addBloodGroupDetails = async(req,res) => {
    try{
        const addBGDetails = new BloodGroupModel(req.body);
        const saveNew = await addBGDetails.save();
        res.status(200).json(saveNew);
    }catch(err){
        res.status(500).json(err.message);
    }
};

const UpdateBloodGroup = async(req,res) => {
    try{
        const UpdatebyID = await BloodGroupModel.findByIdAndUpdate(req.params.id,req.body);
        res.status(200).json(UpdatebyID);
    }catch(err){
        res.status(500).json(err.message);
    }
};

const DeleteBloodGroup = async(req,res) => {
    try{
        const DeletebyId = await BloodGroupModel.findByIdAndDelete(req.params.id);
        res.status(200).json(DeletebyId);
    }catch(err){
        res.status(500).json(err.message);
    }
};

const BGdropDown = async(req,res) => {
    try{
        const dropDown = await BloodGroupModel.distinct("bloodgroup");
        res.status(200).json(dropDown);
    }catch(err){
        res.status(500).json(err.message);
    }
};

module.exports = {findallrecords,addBloodGroupDetails,UpdateBloodGroup,DeleteBloodGroup,BGdropDown}
