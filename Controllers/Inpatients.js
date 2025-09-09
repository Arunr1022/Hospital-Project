const InpatientModel = require('../Models/InpatientSchema');

const PatientCount = async(req,res) => {
    try{
        const count = await InpatientModel.countDocuments();
        res.status(201).json(count)
    }catch(err){
        res.status(500).json(err.message);
    }
}

const PatientDetails = async(req,res) =>{
    try{
        const showPatientDetails = await InpatientModel.find();
        res.status(200).json(showPatientDetails)
    }catch(err){
        res.status(500).json(err.message);
    }
};

const AddInpatients = async(req,res) => {
    try{
        const newInpatientsData = new InpatientModel(req.body);
        const saveNewData = await newInpatientsData.save();
        res.status(201).json(saveNewData)
    }catch(err){
        res.status(500).send(err.message);
    }
};

const InPatientsUpdate = async(req,res) => {
    try{
        const UpdateInpatients = await InpatientModel.findByIdAndUpdate(req.params.id,req.body, {new : true});
        res.status(201).json(UpdateInpatients)
    }catch(err){
        res.status(500).send(err.message);
    }
};

const InpatientsDelete = async(req,res) => {
    try{
        const PatientDeleteByID = await InpatientModel.findByIdAndDelete(req.params.id);
        res.status(200).send({message : "In-Paitent Deleted", data:PatientDeleteByID});
    }catch(err){
        res.status(500).send({message : err.message});
    }
};

const InPatientsDeptDropDown = async(req,res) => {
    try{
        const departmentdropdown = await InpatientModel.distinct("department");
        res.status(200).json(departmentdropdown);
    }catch(err){
        res.status(500).json(err.message);
    }
}

module.exports={PatientCount,PatientDetails,InPatientsUpdate,InpatientsDelete,AddInpatients,InPatientsDeptDropDown};