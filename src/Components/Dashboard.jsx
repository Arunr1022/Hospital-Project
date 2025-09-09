import { useEffect } from 'react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function DashboardPage() {
    //Admin State variables
    const [profile, setProfile] = useState({});
    
    //Doctor State Variables
    const [totalDoctors, setTotalDoctors] = useState(0);
    const [docDetails, setDocDetails] = useState([]);
    const [filteredDoctor, setFilteredDoctor] = useState([]);

    //InPatients state variables + CRUD Operations
    const [totalInPatients, setTotalInPatients] = useState(0);
    const [InpatientDetails, setInPatientDetails] = useState([]);
    const [filteredPatients, setFilteredPatients] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [InPatientData, setInPatientData] = useState({ name: "", age: "", gender: "", doctor: "", department: "", admissionDate: "", roomNo: "", condition: "" });
    const [IsEditing, setIsEditing] = useState(false);
    const [EditingPatientId, setEditingPatientId] = useState(null);


    //OutPatients state variables + CRUD Operations
    const [totalOP, setTotalOP] = useState(0);
    const [OPDetails, setOPDetails] = useState([]);
    const [OPFiltered, setOPFiltered] = useState([]);
    const [IsModalOpen1, setIsModalOpen1] = useState(false);
    const [OPData, setOPData] = useState({ name: "", age: "", gender: "", doctor: "", department: "", visitDate: "", condition: "" });
    const [EditingOPatientId, setOPatientId] = useState(null);


    //Appointment State Variables + CRUD Operations
    const [totalAppointment, setTotalAppointment] = useState(0);
    const [AppointmentDetails, setAppointmentDetails] = useState([]);
    const [APFiltered, setAPFiltered] = useState([]);
    const [APModalopen, setAPModalopen] = useState(false);
    const [APData, setAPData] = useState({ name: "", doctor: "", date: "", timing: "", status: "" });
    const [EditingAP, setEditingAP] = useState(null);

    const navigate = useNavigate();
    //Fetching User Profile --------------------------------------------------------------------------------------------------->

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
        navigate("/", { replace: true });
    };

    //Fetching Doctor Counts ---------------------------------------------------------------------------------------------->
    useEffect(() => {
        const fetchData = async () => {
            try {
                const doctorsRes = await axios.get("http://localhost:5000/totaldoctors");
                setTotalDoctors(doctorsRes.data.count);
            } catch (err) {
                alert(err.message);
            }
        }
        fetchData();
    }, []);

    //Fetching Total In-Patients ------------------------------------------------------------------------------------------>

    const fetchTotalPatients = async () => {
        try {
            const res = await axios.get('http://localhost:5000/totalInpatients');
            setTotalInPatients(res.data);
        } catch (err) {
            alert(err.message);
        }
    }

    useEffect(() => {
        fetchTotalPatients();
    }, []);

    //Fetching Total Out-Patients ------------------------------------------------------------------------------------------>
    const fetchTotalOP = async () => {
        try {
            const res = await axios.get('http://localhost:5000/totalOP');
            setTotalOP(res.data);
        } catch (err) {
            alert(err.message);
        }
    }

    useEffect(() => {
        fetchTotalOP()
    }, []);

    //Fetching Total Appointment ------------------------------------------------------------------------------------------>
    const fetchTotalAP = async () => {
        try{
            const res = await axios.get('http://localhost:5000/totalappointments');
            setTotalAppointment(res.data);
        }catch(err){
            alert(err.message);
        }
    }

    useEffect(()=>{
        fetchTotalAP();
    },[]);


    //Fetching Doctor Details --------------------------------------------------------------------------------------------->
    useEffect(() => {
        const docDetailsFetch = async () => {
            try {
                const res = await axios.get("http://localhost:5000/doctorsDetails");
                setDocDetails(res.data);
                setFilteredDoctor(res.data);
            } catch (err) {
                alert(err.message);
            }
        }
        docDetailsFetch();
    }, []);


    //Fetching Paitents Details and Status -------------------------------------------------------------------------------->

    const fetchPaitentsDetails = async () => {
        try {
            const res = await axios.get('http://localhost:5000/InpatientDetails');
            setInPatientDetails(res.data);
            setFilteredPatients(res.data)
        } catch (err) {
            alert(err.message);
        }
    }

    useEffect(() => {
        fetchPaitentsDetails();
    }, []);

    //Fetching Out Paitents Details and Status -------------------------------------------------------------------------------->
    const fetchOPDetails = async () => {
        try {
            const res = await axios.get('http://localhost:5000/OPdetails');
            setOPDetails(res.data);
            setOPFiltered(res.data);
        } catch (err) {
            alert(err.message);
        }
    }

    useEffect(() => {
        fetchOPDetails();
    }, []);

    //Fetching Appointments Details and Status ------------------------------------------------------------------------------->

    const fetchAPDetails = async () => {
        try{
            const res = await axios.get('http://localhost:5000/appointmentdetails');
            setAppointmentDetails(res.data);
            setAPFiltered(res.data);
        }catch(err){
            alert(err.message);
        }
    }

    useEffect(() => {
        fetchAPDetails();
    },[]);


    //Fetching the IP details from modal and add in backend server mongoDB --------------------------------------------------->

    const AddInpatientsData = async () => {
        try {

            if (IsEditing) {
                await axios.patch(`http://localhost:5000/updatepatients/${EditingPatientId}`, InPatientData);
                alert('Updated Successfully');
            } else {
                await axios.post('http://localhost:5000/addInpatients', InPatientData);
                alert('Added data successfully');
            }

            await fetchPaitentsDetails();
            await fetchTotalPatients();


            setInPatientData({ name: "", age: "", gender: "", doctor: "", department: "", admissionDate: "", roomNo: "", condition: "" });
            setIsModalOpen(false);
            setEditingPatientId(null);
        } catch (err) {
            alert(err.message);
        }
    };

    //Fetching the OP details from modal and add in backend server mongoDB --------------------------------------------------->
    const AddOPList = async () => {
        try {

            if (IsEditing) {
                await axios.patch(`http://localhost:5000/updateOP/${EditingOPatientId}`, OPData);
                alert('Updated Record Successfully')
            } else {
                await axios.post('http://localhost:5000/Opadd', OPData);
                alert('Added Data Successfully');
            }


            //After added the data it should view the updated data so that is why i called fetchOPDetails and fectTotalOP
            await fetchOPDetails();
            await fetchTotalOP();

            //After added the data modal form should be empty and close after click the add button
            setOPData({ name: "", age: "", gender: "", doctor: "", department: "", visitDate: "", condition: "" });
            setIsModalOpen1(false);
            setOPatientId(null);

        } catch (err) {
            alert(err.message);
        }
    };

    //Fetching the AP details from modal and add in backend server mongoDB --------------------------------------------------->
    const AddAPList = async () => {
        try{

            if(IsEditing) {
                await axios.patch(`http://localhost:5000/updateappointment/${EditingAP}`, APData);
                alert('Updated Record Successfully');
            }else{
                await axios.post('http://localhost:5000/addappointment', APData);
                alert('Added Data Successfully');
            }

            await fetchAPDetails();
            await fetchTotalAP();

            setAPData({name: "", doctor: "", date: "", timing: "", status: "" });
            setAPModalopen(false);
            setEditingAP(null);
        }catch(err) {
            alert(err.message);
        }
    };

    //The below function helps to search patients in search field --------------------------------------------------------->
    const handleSearch = (e) => {
        const searchText = e.target.value.toLowerCase();
        const filteredData = InpatientDetails.filter((user) =>
            user.name.toLowerCase().includes(searchText));
        setFilteredPatients(filteredData);
    }

    //The below function helps to search Doctor in search field ----------------------------------------------------------->
    const handleSearchDoc = (e) => {
        const searchDoc = e.target.value.toLowerCase();
        const filteredDocData = docDetails.filter((docs) =>
            docs.name.toLowerCase().includes(searchDoc));
        setFilteredDoctor(filteredDocData);
    };

    //The below function helps to search OutPatient in search field ----------------------------------------------------------->
    const handleSearchOP = (e) => {
        const searchText = e.target.value.toLowerCase();
        const filteredData = OPDetails.filter((OPS) =>
            OPS.name.toLowerCase().includes(searchText));
        setOPFiltered(filteredData);
    };

    //The below function helps to search Appointment in search field ----------------------------------------------------------->
    const handlesearchAP = (e) => {
        const searchText = e.target.value.toLowerCase();
        const filteredData = AppointmentDetails.filter((APL) =>
            APL.name.toLowerCase().includes(searchText));
        setAPFiltered(filteredData);
    };


    //Below Function helps to delete a In-Paitent
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this patient record ?")
        if (confirmDelete) {
            try {
                await axios.delete(`http://localhost:5000/deleteInpatient/${id}`);
                const updateInpatientList = InpatientDetails.filter((inpatient) => inpatient._id !== id);
                setInPatientDetails(updateInpatientList);
                setFilteredPatients(updateInpatientList);
                setTotalInPatients(updateInpatientList.length)
            } catch (err) {
                alert('Deletion Failed' + err.message);
            }
        }
    };

    //Below Function helps to delete Out-Paitents
    const handleDeleteOP = async (id) => {
        const confirmDelete = window.confirm(`Are you sure want to delete this patient's record ?`);
        if (confirmDelete) {
            try {
                await axios.delete(`http://localhost:5000/OPdelete/${id}`);
                const UpdatedOPList = OPDetails.filter((OPList) => OPList._id !== id);
                setOPDetails(UpdatedOPList);
                setOPFiltered(UpdatedOPList);
                setTotalOP(UpdatedOPList.length);
            } catch (err) {
                alert(err.message);
            }
        }
    };

    //Below Function helps to delete record in Appointment list
    const handleDeleteAP = async(id) => {
        const confirmDate = window.confirm(`Are you sure want to delete this Appointment ?`);
        if(confirmDate){
            try{
                await axios.delete(`http://localhost:5000/appointmentdelete/${id}`);
                const UpdateAPList = AppointmentDetails.filter((APList) => APList._id !==id);
                setAppointmentDetails(UpdateAPList);
                setAPFiltered(UpdateAPList);
                setTotalAppointment(UpdateAPList.length);
            }catch(err){
                alert(err.message);
            }
        }
    };




    // Add InPatients Details
    const handleAddRecord = () => {
        setInPatientData({ name: "", age: "", gender: "", doctor: "", department: "", admissionDate: "", roomNo: "", condition: "" });
        setIsEditing(false);
        setIsModalOpen(true);
    };

    // Add OutPatients Details
    const handleOPAddRecord = () => {
        setOPData({ name: "", age: "", gender: "", doctor: "", department: "", visitDate: "", condition: "" });
        // setIsEditing(false);
        setIsModalOpen1(true);
    };

    //Add Appointment Details
    const handleAPAddRecord = () => {
        setAPData({ name: "", doctor: "", date: "", timing: "", status: "" });
        setAPModalopen(true);
    }

    //InPatient-Data fetch from modal
    const handleInpatientData = (e) => {
        setInPatientData({ ...InPatientData, [e.target.name]: e.target.value });
    }

    //OutPatient-Data fetch from modal
    const handleOutpatientData = (e) => {
        setOPData({ ...OPData, [e.target.name]: e.target.value });
    }

    //Appointment-Data fetch from Modal
    const handleAPData = (e) => {
        setAPData({ ...APData, [e.target.name]: e.target.value });
    }

    //Close modal
    const closeModal = () => {
        setIsModalOpen(false);
    };

    //Close modal1
    const closeModal1 = () => {
        setIsModalOpen1(false);
    };

    //Close Modal for Appointment
    const closeModalAP = () => {
        setAPModalopen(false);
    }

    //Handling Edit Record
    const handleEditInpatientRecord = (patient) => {
        setInPatientData(patient);
        setIsEditing(true);
        setEditingPatientId(patient._id);
        setIsModalOpen(true);
    };

    //Handling Edit OP Record
    const handleEditOpatientID = (OPatients) => {
        setOPData(OPatients);
        setIsEditing(true);
        setOPatientId(OPatients._id);
        setIsModalOpen1(true);
    };

    //Handling Edit AP Record
    const handleEditAPID = (APLists) => {
        setAPData(APLists);
        setIsEditing(true);
        setEditingAP(APLists._id);
        setAPModalopen(true);
    }


    return <>
        <nav className="navbar navbar-expand-lg bg-body-tertiary">
            <div className="container-fluid">
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav">
                        <li className="nav-item">
                            <Link to='/'><button type="submit" className="btn btn-primary">Home</button></Link>
                        </li>
                        <a className="navbar-brand" id='profile'>Hi {profile?.Users?.name}, Welcome to the Dashboard</a>
                        <li className="nav-item" id='Logout'>
                            <Link to='/'><button type="submit" className="btn btn-primary" onClick={LogoutSession}>Logout</button></Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
        <div>
            <h4>Doctors : {totalDoctors}</h4>
        </div>
        <div>
            <input type="search" placeholder='Search here' onChange={handleSearchDoc} />
        </div>
        <div className='docDetails'>
            <div className='sidebar'></div>
            <div className='TableContainer'>
                <table className="table table-hover" id='DocTable'>
                    <thead>
                        <tr>
                            <th scope="col">#</th>
                            <th scope="col">Name</th>
                            <th scope="col">Department</th>
                            <th scope="col">Availability</th>
                            <th scope="col">Timing</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredDoctor.map((doctor, index) => (
                            <tr key={index}>
                                <th scope="row">{index + 1}</th>
                                <td>{doctor.name}</td>
                                <td>{doctor.department}</td>
                                <td>{doctor.availability.days.join(", ")}</td>
                                <td>{doctor.availability.timing}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>

        <div>
            <h4>InPatients : {totalInPatients}</h4>
        </div>
        <div>
            <input type="search" placeholder='Search here' onChange={handleSearch} />
            <button type="button" className="btn btn-outline-success btn-sm" onClick={handleAddRecord}>Add Patients</button>
        </div>
        <div className='InpatientsDetails'>
            <table className="table table-hover">
                <thead>
                    <tr>
                        <th scope='col'>#</th>
                        <th scope='col'>Name</th>
                        <th scope='col'>Age</th>
                        <th scope='col'>Gender</th>
                        <th scope='col'>Doctor</th>
                        <th scope='col'>Department</th>
                        <th scope='col'>Admission Date</th>
                        <th scope='col'>Room No</th>
                        <th scope='col'>Condition </th>
                        <th scope='col'>Action </th>
                    </tr>
                </thead>
                <tbody>
                    {filteredPatients.map((patients, index) => (
                        <tr key={index}>
                            <th>{index + 1}</th>
                            <td>{patients.name}</td>
                            <td>{patients.age}</td>
                            <td>{patients.gender}</td>
                            <td>{patients.doctor}</td>
                            <td>{patients.department}</td>
                            <td>{patients.admissionDate}</td>
                            <td>{patients.roomNo}</td>
                            <td>{patients.condition}</td>
                            <td>
                                <button type="button" className="btn btn-outline-success btn-sm" onClick={() => handleEditInpatientRecord(patients)}>Edit</button>
                                <button type="button" className="btn btn-outline-success btn-sm" onClick={() => handleDelete(patients._id)}>Remove</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {isModalOpen && (
                <div className='modal'>
                    <div className='modal-content'>
                        <span className="close" onClick={closeModal}>&times;</span>
                        <h2>In-Patients Record</h2>
                        <div className="inputgroup">
                            <label>Full Name :</label>
                            <input type="text" name='name' value={InPatientData.name} onChange={handleInpatientData} />
                        </div>
                        <div className="inputgroup">
                            <label>Age :</label>
                            <input type="text" name='age' value={InPatientData.age} onChange={handleInpatientData} />
                        </div>
                        <div className="inputgroup">
                            <label>Gender :</label>
                            <input type="text" name='gender' value={InPatientData.gender} onChange={handleInpatientData} />
                        </div>
                        <div className="inputgroup">
                            <label>Doctor :</label>
                            <input type="text" name='doctor' value={InPatientData.doctor} onChange={handleInpatientData} />
                        </div>
                        <div className="inputgroup">
                            <label>Department :</label>
                            <input type="text" name='department' value={InPatientData.department} onChange={handleInpatientData} />
                        </div>
                        <div className="inputgroup">
                            <label>AdmissionDate :</label>
                            <input type="text" name='admissionDate' value={InPatientData.admissionDate} onChange={handleInpatientData} />
                        </div>
                        <div className="inputgroup">
                            <label>RoomNo :</label>
                            <input type="text" name='roomNo' value={InPatientData.roomNo} onChange={handleInpatientData} />
                        </div>
                        <div className="inputgroup">
                            <label>Condition :</label>
                            <input type="text" name='condition' value={InPatientData.condition} onChange={handleInpatientData} />
                        </div>
                        <button type="button" className="btn btn-success" onClick={AddInpatientsData}>ADD</button>
                    </div>
                </div>
            )}
        </div>

        <div>
            <h4>Out-Paitents : {totalOP}</h4>
        </div>
        <div>
            <input type="search" placeholder='Search here' onChange={handleSearchOP} />
            <button type="button" className="btn btn-outline-success btn-sm" onClick={handleOPAddRecord}>Add Patients</button>
        </div>


        <div className='Opdetails'>
            <div className='TableContainerOP'>
                <table className="table table-hover" id='OPTable'>
                    <thead>
                        <tr>
                            <th scope="col">#</th>
                            <th scope="col">Name</th>
                            <th scope="col">Age</th>
                            <th scope="col">Gender</th>
                            <th scope="col">Doctor</th>
                            <th scope="col">Department</th>
                            <th scope="col">VisitDate</th>
                            <th scope="col">Condition</th>
                            <th scope="col">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {OPFiltered.map((OPatients, index) => (
                            <tr key={index}>
                                <th scope="row">{index + 1}</th>
                                <td>{OPatients.name}</td>
                                <td>{OPatients.age}</td>
                                <td>{OPatients.gender}</td>
                                <td>{OPatients.doctor}</td>
                                <td>{OPatients.department}</td>
                                <td>{OPatients.visitDate}</td>
                                <td>{OPatients.condition}</td>
                                <td>
                                    <button type="button" className="btn btn-outline-success btn-sm" onClick={() => handleEditOpatientID(OPatients)}>Edit</button>
                                    <button type="button" className="btn btn-outline-success btn-sm" onClick={() => handleDeleteOP(OPatients._id)}>Remove</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {IsModalOpen1 && (
                    <div className='modal'>
                        <div className='modal-content'>
                            <span className="close" onClick={closeModal1}>&times;</span>
                            <h2>In-Patients Record</h2>
                            <div className="inputgroup">
                                <label>Full Name :</label>
                                <input type="text" name='name' value={OPData.name} onChange={handleOutpatientData} />
                            </div>
                            <div className="inputgroup">
                                <label>Age :</label>
                                <input type="text" name='age' value={OPData.age} onChange={handleOutpatientData} />
                            </div>
                            <div className="inputgroup">
                                <label>Gender :</label>
                                <input type="text" name='gender' value={OPData.gender} onChange={handleOutpatientData} />
                            </div>
                            <div className="inputgroup">
                                <label>Doctor :</label>
                                <input type="text" name='doctor' value={OPData.doctor} onChange={handleOutpatientData} />
                            </div>
                            <div className="inputgroup">
                                <label>Department :</label>
                                <input type="text" name='department' value={OPData.department} onChange={handleOutpatientData} />
                            </div>
                            <div className="inputgroup">
                                <label>VisitDate :</label>
                                <input type="text" name='visitDate' value={OPData.visitDate} onChange={handleOutpatientData} />
                            </div>
                            <div className="inputgroup">
                                <label>Condition :</label>
                                <input type="text" name='condition' value={OPData.condition} onChange={handleOutpatientData} />
                            </div>
                            <button type="button" className="btn btn-success" onClick={AddOPList}>ADD</button>
                        </div>
                    </div>
                )}
            </div>
        </div>

        <div>
            <h4>Appointment List : {totalAppointment}</h4>
        </div>
        <div>
            <input type="search" placeholder='Search here' onChange={handlesearchAP}/>
            <button type="button" className="btn btn-outline-success btn-sm" onClick={handleAPAddRecord}>Add Patients</button>
        </div>

        <div className='AppointmentDetails'>
            <div className='TableContainerAP'>
                <table className="table table-hover" id='APTable'>
                    <thead>
                        <tr>
                            <th scope="col">#</th>
                            <th scope="col">Name</th>
                            <th scope="col">Doctor</th>
                            <th scope="col">Date</th>
                            <th scope="col">Timing</th>
                            <th scope="col">Status</th>
                            <th scope="col">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {APFiltered.map((APDetails, index) => (
                            <tr key={index}>
                                <th scope="row">{index + 1}</th>
                                <td>{APDetails.name}</td>
                                <td>{APDetails.doctor}</td>
                                <td>{APDetails.date}</td>
                                <td>{APDetails.timing}</td>
                                <td>{APDetails.status}</td>
                                <td>
                                    <button type="button" className="btn btn-outline-success btn-sm" onClick={() => handleEditAPID(APDetails)}>Edit</button>
                                    <button type="button" className="btn btn-outline-success btn-sm" onClick={()=>handleDeleteAP(APDetails._id)}>Remove</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {APModalopen && (
                    <div className='modal'>
                        <div className='modal-content'>
                            <span className="close" onClick={closeModalAP}>&times;</span>
                            <h2>Appointment Record</h2>
                            <div className="inputgroup">
                                <label>Full Name :</label>
                                <input type="text" name='name' value={APData.name} onChange={handleAPData} />
                            </div>
                            <div className="inputgroup">
                                <label>Doctor :</label>
                                <input type="text" name='doctor' value={APData.doctor}  onChange={handleAPData}/>
                            </div>
                            <div className="inputgroup">
                                <label>Date :</label>
                                <input type="text" name='date' value={APData.date} onChange={handleAPData} />
                            </div>
                            <div className="inputgroup">
                                <label>Timing :</label>
                                <input type="text" name='timing' value={APData.timing}  onChange={handleAPData}/>
                            </div>
                            <div className="inputgroup">
                                <label>Status :</label>
                                <input type="text" name='status' value={APData.status} onChange={handleAPData} />
                            </div>
                            <button type="button" className="btn btn-success" onClick={AddAPList}>ADD</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    </>
}

export default DashboardPage;