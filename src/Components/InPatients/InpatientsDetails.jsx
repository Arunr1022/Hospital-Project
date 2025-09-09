import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import 'bootstrap-icons/font/bootstrap-icons.css';


function InpatientsDetails() {

    const [InpatientDetails, setInPatientDetails] = useState([]);
    const [filteredPatients, setFilteredPatients] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [InPatientData, setInPatientData] = useState({ name: "", age: "", gender: "", doctor: "", department: "", admissionDate: "", roomNo: "", condition: "", contact: null });
    const [IsEditing, setIsEditing] = useState(false);
    const [EditingPatientId, setEditingPatientId] = useState(null);
    const [DeptDropDown, setDeptDropDown] = useState([]);
    const [DocDropDown, setDocDropDown] = useState([]);

    const [currentpage, setCurrentPage] = useState(1);
    const [PostPerPage, setPostPerPage] = useState(10);

    const indexOfLastPage = currentpage * PostPerPage;
    const indexOfFirstPage = indexOfLastPage - PostPerPage;

    const currentPost = filteredPatients.slice(indexOfFirstPage, indexOfLastPage);

    const totalPage = Math.ceil(filteredPatients.length / PostPerPage);

    //Function for Pagnation

    const handlePageChange = (page) => {
        setCurrentPage(page);
    };


    //Fetching Paitents Details and Status -------------------------------------------------------------------------------->
    const fetchInpatientDetails = async () => {
        try {
            const res = await axios.get('http://localhost:5000/InpatientDetails');
            setInPatientDetails(res.data);
            setFilteredPatients(res.data);
        } catch (err) {
            alert(err.message);
        }
    }

    useEffect(() => {
        fetchInpatientDetails();
    }, []);

    //The below function helps to search patients in search field --------------------------------------------------------->
    const handleSearch = (e) => {
        const searchInPatient = e.target.value.toLowerCase();
        const filteredData = InpatientDetails.filter((inpatients) =>
            inpatients.name.toLowerCase().includes(searchInPatient));
        setFilteredPatients(filteredData);
    }

    //Fetching the IP details from modal and add in backend server mongoDB --------------------------------------------------->

    const AddInpatientsData = async () => {
        try {

            if(!Validation()){
                return
            }

            if (IsEditing) {
                await axios.patch(`http://localhost:5000/updatepatients/${EditingPatientId}`, InPatientData);
                alert('Updated Successfully');
            } else {
                await axios.post('http://localhost:5000/addInpatients', InPatientData);
                alert('Added data successfully');
            }

            await fetchInpatientDetails();


            setInPatientData({ name: "", age: "", gender: "", doctor: "", department: "", admissionDate: "", roomNo: "", condition: "", contact: null });
            setIsModalOpen(false);
            setEditingPatientId(null);
        } catch (err) {
            alert(err.message);
        }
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
            } catch (err) {
                alert('Deletion Failed' + err.message);
            }
        }
    };

    //Fetch Department details to make dropdown list
    const DepartDropDown = async () => {
        try {
            const res = await axios.get('http://localhost:5000/departmentdropdown');
            setDeptDropDown(res.data);
        } catch (err) {
            alert(err.message);
        }
    }

    useEffect(() => {
        DepartDropDown();
    }, [])

    const DoctorDropDown = async () => {
        try {
            const res = await axios.get('http://localhost:5000/docdropdown');
            setDocDropDown(res.data);
        } catch (err) {
            alert(err.message);
        }
    }

    useEffect(() => {
        DoctorDropDown();
    }, []);

    //Add In-Patients Record
    const handleAddRecord = () => {
        setInPatientData({ name: "", age: "", gender: "", doctor: "", department: "", admissionDate: "", roomNo: "", condition: "", contact: null });
        setIsEditing(false);
        setIsModalOpen(true);
    }

    const handleEditInpatientRecord = (patient) => {
        setInPatientData(patient);
        setIsEditing(true);
        setEditingPatientId(patient._id);
        setIsModalOpen(true);
    };

    //InPatient-Data fetch from modal
    const handleInpatientData = (e) => {
        setInPatientData({ ...InPatientData, [e.target.name]: e.target.value });
    }

    //Close modal
    const closeModal = () => {
        setIsModalOpen(false);
    };

    //Form Validation
    //const [InPatientData, setInPatientData] = useState({ name: "", age: "", gender: "", doctor: "", department: "", admissionDate: "", roomNo: "", condition: "", contact: null });

    const Validation = () => {
        if (!InPatientData.name.trim()) {
            alert("Fill the Name")
            return false;
        }
        if (!InPatientData.age.trim()) {
            alert("Fill the Age")
            return false;
        }
        if (!InPatientData.gender) {
            alert("Select the Gender")
            return false;
        }
        if (!InPatientData.doctor) {
            alert("Select the Doctor")
            return false;
        }
        if (!InPatientData.department) {
            alert("Select the Department")
            return false;
        }

        if (!InPatientData.admissionDate) {
            alert("Select the Admission Date")
            return false;
        }
        if (!InPatientData.roomNo) {
            alert("Fill the RoomNo")
            return false;
        }
        if (!InPatientData.condition) {
            alert("Fill the Condition")
            return false;
        }

        return true;
    }

    return <>
        <div className="section-header">
            <h4>In-Patients Record</h4>
            <input type="search" placeholder='Search here' className="form-control" id="searchsection" onChange={handleSearch} />
            <button type="button" className="btn btn-outline-success btn-sm" onClick={handleAddRecord}>Add Patients</button>
            <Link to='/maindashboard' className="btn btn-outline-primary btn-sm">Dashboard</Link>
        </div>
        <div className='InpatientsDetails'>
            <table className="table table-hover" id="InPatientsTable">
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
                        <th scope='col'>Contact </th>
                        <th scope='col'>Action </th>
                    </tr>
                </thead>
                <tbody>
                    {currentPost.map((patients, index) => (
                        <tr key={index}>
                            <th scope="row">{indexOfFirstPage + index + 1}</th>
                            <td>{patients.name}</td>
                            <td>{patients.age}</td>
                            <td>{patients.gender}</td>
                            <td>{patients.doctor}</td>
                            <td>{patients.department}</td>
                            <td>{patients.admissionDate}</td>
                            <td>{patients.roomNo}</td>
                            <td>{patients.condition}</td>
                            <td>{patients.contact}</td>
                            <td>
                                <button type="button" className="btn btn-outline-success btn-sm" id="edit" onClick={() => handleEditInpatientRecord(patients)}> <i className="bi bi-pencil-square"></i></button>
                                <button type="button" className="btn btn-outline-danger btn-sm" onClick={() => handleDelete(patients._id)}><i className="bi bi-trash-fill"></i></button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <div className="Pagnation">
                <button className="btn btn-success custombtn" onClick={() => { handlePageChange(1) }}>First</button>
                <button className="btn btn-success custombtn" onClick={() => { handlePageChange(currentpage - 1) }}>Previous</button>
                <button className="btn btn-success custombtn" onClick={() => { handlePageChange(currentpage + 1) }}>Next</button>
                <button className="btn btn-success custombtn" onClick={() => { handlePageChange(totalPage) }}>Last</button>
            </div>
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
                            <input type="number" name='age' value={InPatientData.age} onChange={handleInpatientData} />
                        </div>
                        <div className="inputgroup">
                            <label>Gender :</label>
                            <input type="text" name='gender' value={InPatientData.gender} onChange={handleInpatientData} />
                        </div>
                        <div className="inputgroup">
                            <label>Doctor :</label>
                            <select className="docselect" name="doctor" value={InPatientData.doctor} onChange={handleInpatientData}>
                                <option value="">Choose Doctor</option>
                                {DocDropDown.map((doc, index) => (
                                    <option key={index} value={doc}>{doc}</option>
                                ))}
                            </select>
                        </div>
                        <div className="inputgroup">
                            <label>Department :</label>
                            <select className="deptselect" name="department" value={InPatientData.department} onChange={handleInpatientData}>
                                <option value="">Departments</option>
                                {DeptDropDown.map((dept, index) => (
                                    <option key={index} value={dept}>{dept}</option>
                                ))}
                            </select>
                        </div>
                        <div className="inputgroup">
                            <label>AdmissionDate :</label>
                            <input type="date" name='admissionDate' value={InPatientData.admissionDate} onChange={handleInpatientData} />
                        </div>
                        <div className="inputgroup">
                            <label>RoomNo :</label>
                            <input type="text" name='roomNo' value={InPatientData.roomNo} onChange={handleInpatientData} />
                        </div>
                        <div className="inputgroup">
                            <label>Condition :</label>
                            <input type="text" name='condition' value={InPatientData.condition} onChange={handleInpatientData} />
                        </div>
                        <div className="inputgroup">
                            <label>Contact :</label>
                            <input type="number" name='contact' value={InPatientData.contact} onChange={handleInpatientData} />
                        </div>
                        <button type="button" className="btn btn-success" onClick={AddInpatientsData}>{IsEditing ? "Update" : "Add"}</button>
                    </div>
                </div>
            )}
        </div>
    </>
}

export default InpatientsDetails;