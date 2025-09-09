const AppointmentModel = require('../Models/AppointmentSchema');

const TotalAppointment = async(req,res) =>{
    try{
        const count = await AppointmentModel.countDocuments();
        res.status(200).json(count);
    }catch(err){
        res.status(400).json(err.message);
    }
};

const AppointmentDetails = async(req,res) =>{
    try{
        const AppointmentList = await AppointmentModel.find();
        res.status(200).json(AppointmentList);
    }catch(err){
        res.status(400).json(err.message);
    }
};

const AddAppointments = async(req,res) => {
    try{
        const newAppointment = new AppointmentModel(req.body);
        const saveAppointment = await newAppointment.save();
        res.status(200).json(saveAppointment);
    }catch(err){
        res.status(400).json(err.message);
    }
};

const UpdateAppointmentById = async(req,res) => {
    try{
        const UpdateAppointment = await AppointmentModel.findByIdAndUpdate(req.params.id,req.body);
        res.status(200).json(UpdateAppointment);
    }catch(err){
        res.status(400).json(err.message);
    }
};

const DeleteAppointmentById = async(req,res) => {
    try{
        const DeleteAppointments = await AppointmentModel.findByIdAndDelete(req.params.id);
        res.status(200).json(DeleteAppointments);
    }catch(err){
        res.status(400).json(err.message);
    }
};



module.exports={TotalAppointment,AppointmentDetails,AddAppointments,UpdateAppointmentById,DeleteAppointmentById}