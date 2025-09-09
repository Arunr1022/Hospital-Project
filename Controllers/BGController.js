const BloodGroupModel = require('../Models/BloodGroups');

const getBloodGroups = async(req,res) => {
    try{
        const getAllBG = await BloodGroupModel.find();
        res.status(200).json(getAllBG);
    }catch(err){
        res.status(500).json(err.message);
    }
};

module.exports={getBloodGroups}