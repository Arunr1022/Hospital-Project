const express = require('express');
const router = express.Router();

const Controllers = require('../Controllers/Controllers');
const verifyToken = require('../Middleware/VerifyToken');
const DocControllers = require('../Controllers/DoctorsController');
const InpatientController = require('../Controllers/Inpatients');
const OPController = require('../Controllers/OutPatientsController');
const AppointmentController = require('../Controllers/AppointmentController');
const HospitalStaffContoller = require('../Controllers/HospitalStaffController');
const BGContoller = require('../Controllers/BGController');
const BGDetails = require('../Controllers/BloodGroupController');
const BGEmail = require('../Controllers/EmailsendController');


//Admin Routers
router.post('/admin/register',Controllers.adminRegister);
router.post('/admin/login',Controllers.adminLogin);
router.get('/profile',verifyToken,Controllers.getProfile);

//Doctor Routers
router.get('/totaldoctors',DocControllers.DoctorCount);
router.get('/doctorsDetails',DocControllers.DoctorsDetails);
router.get('/docdropdown',DocControllers.DoctorDropDown);

//In-Patients Routers
router.get('/totalInpatients',InpatientController.PatientCount);
router.get('/InpatientDetails',InpatientController.PatientDetails);
router.patch('/updatepatients/:id',InpatientController.InPatientsUpdate);
router.delete('/deleteInpatient/:id',InpatientController.InpatientsDelete);
router.post('/addInpatients',InpatientController.AddInpatients);
router.get('/departmentdropdown',InpatientController.InPatientsDeptDropDown);

//OutPatients Routers
router.get('/totalOP',OPController.OPCounts);
router.get('/OPdetails',OPController.OPDetails);
router.delete('/OPdelete/:id',OPController.OPDelete);
router.post('/Opadd',OPController.OPListAdd);
router.patch('/updateOP/:id',OPController.OPListUpdate);
router.get('/departmentdropdown',OPController.departmentdropdown);

//Appointment List
router.get('/totalappointments',AppointmentController.TotalAppointment);
router.get('/appointmentdetails',AppointmentController.AppointmentDetails);
router.delete('/appointmentdelete/:id',AppointmentController.DeleteAppointmentById);
router.post('/addappointment',AppointmentController.AddAppointments);
router.patch('/updateappointment/:id',AppointmentController.UpdateAppointmentById);

//Hospital Staff
router.get('/totalstaff',HospitalStaffContoller.StaffCount);
router.get('/staffdetails',HospitalStaffContoller.StaffDetails);
router.delete('/staffdelete/:id',HospitalStaffContoller.DeleteStaffs);
router.patch('/updatestaff/:id',HospitalStaffContoller.UpdateStaffs);
router.post('/addstaffs',HospitalStaffContoller.AddStaffs);
router.get('/deptdropdown',HospitalStaffContoller.deptDropDown);

//BloodGroup
router.get('/getBloodGroup',BGContoller.getBloodGroups);

//BloodGroupDetails
router.get('/getBGlist',BGDetails.findallrecords);
router.post('/addBGlist',BGDetails.addBloodGroupDetails);
router.patch('/updateBGlist/:id',BGDetails.UpdateBloodGroup);
router.delete('/deleteBGlist/:id',BGDetails.DeleteBloodGroup);
router.get('/BGdropdown',BGDetails.BGdropDown);

//BloodGroupAutoMail
router.post('/sendEmail',BGEmail.sendEmail);

module.exports=router;