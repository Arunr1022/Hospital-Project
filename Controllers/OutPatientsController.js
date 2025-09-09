const OutPatientsModel = require('../Models/OutPatientsSchema');

const OPCounts = async(req,res) => {
    try{
        const count = await OutPatientsModel.countDocuments();
        res.status(200).json(count);
    }catch(err){
        res.status(400).json(err.message);
    }
};

const OPDetails = async(req,res) =>{
    try{
        const OPDetails = await OutPatientsModel.find();
        res.status(200).json(OPDetails);
    }catch{
        res.status(400).json(err.message);
    }
};

const OPListAdd = async(req,res) => {
    try{
        const newList = new OutPatientsModel(req.body);
        const saveList = await newList.save();
        res.status(200).json(saveList);
    }catch(err){
        res.status(400).json(err.message);
    }
};

const OPListUpdate = async(req,res) => {
    try{
        const OPListUpdateByID = await OutPatientsModel.findByIdAndUpdate(req.params.id,req.body);
        res.status(200).json(OPListUpdateByID);
    }catch(err){
        res.status(400).json(err.message);
    }
}

const OPDelete = async(req,res) => {
    try{
        const OPDelete = await OutPatientsModel.findByIdAndDelete(req.params.id);
        res.status(200).json(OPDelete);
    }catch(err){
        res.status(400).json(err.message);
    }
};

const departmentdropdown = async(req,res) => {
    try{
        const deptdropdown = await OutPatientsModel.distinct("department");
        res.status(200).json(deptdropdown);
    }catch(err){
        res.status(500).json(err.message);
    }
}


module.exports={OPCounts,OPDetails,OPDelete,OPListAdd,OPListUpdate,departmentdropdown};