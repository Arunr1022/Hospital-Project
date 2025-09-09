import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import DoctorDetails from './Doctors/Doctors';
import InpatientsCount from './InPatients/Inpatients';
import OutPatientsCount from './OutPatients/OutPatients';
import AppointmentPieChart from './Appoinment/AppointmentPie';
import InPatientsPie from './InPatients/InPatientsPie';
import FinancialPieChart from './FinancialPieChart';
import HospitalStaffsCount from './HospitalStaffs/HospitalStaffs';
import BedOccupancyDetails from './BedOccupancy';
import AppointmentDetails from './Appoinment/AppointmentList';
import GetBloodGroup from './BloodGroups/BloodGroups';


function MainDashboard() {

    //Admin State variables
    const [profile, setProfile] = useState({});
    const navigate = useNavigate();

    const { totalDoctors } = DoctorDetails();
    const { totalInPatients } = InpatientsCount();
    const { totalOP } = OutPatientsCount();
    const { totalstaffs } = HospitalStaffsCount();

    useEffect(() => {
        const fetchProfile = async () => {
            const token = localStorage.getItem("token");
            try {
                const profileRes = await axios.get("http://localhost:5000/profile", {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setProfile(profileRes.data)
            } catch (err) {
                alert(err.message);
            }
        }
        fetchProfile();
    }, []);

    //Function helps admin to logout the Dashboard. ----------------------------------------------------------------------->
    const LogoutSession = () => {
        localStorage.removeItem("token");
        sessionStorage.clear();
        navigate("/", { replace: true });
    };

    return <>
        <nav className="navbar bg-body-tertiary px-4">
            <div className="container-fluid">
                <span className="navbar-brand mb-0 h1"><img src="Medivista Logo\ChatGPT Image Aug 13, 2025, 12_36_28 AM.png" alt="Logo"  className='DashboardLogo'/></span>
                <div className="Admin">
                    <h4>Hi {profile?.Users?.name}, Welcome</h4>
                </div>
                <Link to='/'><button type="button" className="btn btn-success" onClick={LogoutSession}>Logout</button></Link>
            </div>
        </nav>


        <div className="container-fluid px-3 py-3">
            <div className="gridContainer">
                <div className="float-sm-start" id='item1'>
                    <div className='AdminContain'>
                        <Link to='/adminprofile'>Admin</Link>
                    </div>
                    <Link to='/docdetails'>Doctors</Link>
                    <Link to='/inpatientDetails'>In-Patients Records</Link>
                    <Link to='/outpatientDetails'>Out-Patients</Link>
                    <Link to='/appoinmentDetails'>Appointments</Link>
                    <Link to='/hospitalstaffDetails'>Hosptal Staffs</Link>
                    <Link to='/blooddonorlist'>Blood Donor List</Link>
                </div>
                <div className="item2">
                    <img src="medical-staff (1).png" className='Icon img-fluid' />
                    <p>Total Doctors : {totalDoctors}</p>
                </div>
                <div className="item3" >
                    <img src="inpatient.png" className='Icon' />
                    <p>Total In-Patients : {totalInPatients}</p>
                </div>
                <div className="item4" >
                    <img src="doctor-consultation.png" className='Icon img-fluid' />
                    <p>Total Out-Patients : {totalOP}</p>
                </div>
                <div className="item5" >
                    <img src="medical-team.png" className='Icon img-fluid' />
                    <h4>Total Staffs : {totalstaffs}</h4>
                </div>
                <div className="item6" ><InPatientsPie /></div>
                <div className="item7" ><FinancialPieChart /></div>
                <div className="item8" ><AppointmentPieChart /></div>
                <div className="item9" ><BedOccupancyDetails /></div>
                <div className="item10" ><GetBloodGroup/></div>
            </div>
            <div className='container-fluid my-3'>
                <div className='table1'>
                    <AppointmentDetails />
                </div>
            </div>

        </div>

    </>
}

export default MainDashboard;