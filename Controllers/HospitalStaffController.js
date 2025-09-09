const HospitalStaffModel = require('../Models/HospitalStaffs');

const StaffCount = async(req,res) => {
    try{
        const count = await HospitalStaffModel.countDocuments();
        res.status(200).json(count);
    }catch(err){
        res.status(400).json(err.message);
    }
};

const StaffDetails = async(req,res) => {
    try{
        const HospitalStaffDetails = await HospitalStaffModel.find();
        res.status(200).json(HospitalStaffDetails);
    }catch(err){
        res.status(400).json(err.message);
    }
}

const AddStaffs = async(req,res) => {
    try{
        const AddStaffs = new HospitalStaffModel(req.body);
        const save = AddStaffs.save();
        res.status(200).json(save);
    }catch(err){
        res.status(400).json(err.message);
    }
}

const UpdateStaffs = async(req,res) => {
    try{
        const UpdateStaffs = await HospitalStaffModel.findByIdAndUpdate(req.params.id,req.body);
        res.status(200).json(UpdateStaffs);
    }catch(err){
        res.status(400).json(err.message);
    }
}

const DeleteStaffs = async(req,res) => {
    try{
        const DeleteStaffs = await HospitalStaffModel.findByIdAndDelete(req.params.id);
        res.status(200).json(DeleteStaffs);
    }catch(err){
        res.status(400).json(err.message);
    }
}

const deptDropDown = async(req,res) => {
    try{
        const deptDropDown = await HospitalStaffModel.distinct("department");
        res.status(200).json(deptDropDown);
    }catch(err){
        res.status(500).json(err.message);
    }
}

module.exports={StaffCount,StaffDetails,AddStaffs,UpdateStaffs,DeleteStaffs,deptDropDown}