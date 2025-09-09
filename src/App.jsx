import './App.css'
import { Routes, Route } from 'react-router-dom'
import HomePage from './Components/Homepage';
import RegisterPage from './Components/RegisterPage';
import LoginPage from './Components/Loginpage';
import DashBoard from './Components/Dashboard';
import MainDashboard from './Components/MainDashboard';
import DoctorDetails from './Components/Doctors/DoctorDetails';
import InpatientsDetails from './Components/InPatients/InpatientsDetails';
import OutPatientsDetails from './Components/OutPatients/OutPatientsDetails';
import AppointmentDetails from './Components/Appoinment/AppointmentList';
import HospitalStaffDetails from './Components/HospitalStaffs/HospitalStaffDetails';
import BedOccupancyDetails from './Components/BedOccupancy';
import BloodDonorList from './Components/BloodGroups/BloodDonorDetails';
import DoctorCards from './Components/Doctors/DoctorsCards';
import AdminProfile from './Components/Admin';

function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/register' element={<RegisterPage />} />
        <Route path='/login' element={<LoginPage />} />
        <Route path='/dashboard' element={<DashBoard />} />
        <Route path='/maindashboard' element={<MainDashboard />} />
        <Route path='/docdetails' element={<DoctorDetails />} />
        <Route path='/inpatientDetails' element={<InpatientsDetails />} />
        <Route path='/outpatientDetails' element={<OutPatientsDetails />} />
        <Route path='/appoinmentDetails' element={<AppointmentDetails />} />
        <Route path='/hospitalstaffDetails' element={<HospitalStaffDetails />} />
        <Route path='/bedsdetails' element={<BedOccupancyDetails />} />
        <Route path='/blooddonorlist' element={<BloodDonorList />} />
        <Route path='/doctorscards' element={<DoctorCards/>} />
        <Route path='/adminprofile' element={<AdminProfile/>} />
      </Routes>
    </>
  )
}

export default App
