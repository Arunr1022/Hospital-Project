import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function OutPatientsDetails() {

    const [OPDetails, setOPDetails] = useState([]);
    const [OPFiltered, setOPFiltered] = useState([]);
    const [IsModalOpen1, setIsModalOpen1] = useState(false);
    const [OPData, setOPData] = useState({ name: "", age: "", gender: "", doctor: "", department: "", visitDate: "", condition: "", contact: null });
    const [IsEditing, setIsEditing] = useState(false);
    const [EditingOPatientId, setOPatientId] = useState(null);
    const [DeptDropDown, setDeptDropDown] = useState([]);
    const [DocDropDown, setDocDropDown] = useState([]);


    const [currentpage, setCurrentPage] = useState(1);
    const [PostPerPage, setPostPerPage] = useState(10);

    //Function for Pagnation

    const indexOfLastPage = currentpage * PostPerPage;
    const indexOfFirstPage = indexOfLastPage - PostPerPage;

    const CurrentPost = OPFiltered.slice(indexOfFirstPage, indexOfLastPage);
    const totalPage = Math.ceil(OPFiltered.length / PostPerPage);

    const handlePageChange = (page) => {
        setCurrentPage(page);
    }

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

    //The below function helps to search OutPatient in search field ----------------------------------------------------------->
    const handleSearchOP = (e) => {
        const searchText = e.target.value.toLowerCase();
        const filteredData = OPDetails.filter((OPS) =>
            OPS.name.toLowerCase().includes(searchText));
        setOPFiltered(filteredData);
    };

    //Fetching department details to make the dropdown
    const departmentdropdown = async () => {
        try {
            const res = await axios.get('http://localhost:5000/departmentdropdown');
            setDeptDropDown(res.data)
        } catch (err) {
            alert(err.message);
        }
    };

    useEffect(() => {
        departmentdropdown();
    }, []);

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

    //Fetching the OP details from modal and add in backend server mongoDB --------------------------------------------------->
    const AddOPList = async () => {
        try {

            if(!Validation()){
                return;
            }

            if (IsEditing) {
                await axios.patch(`http://localhost:5000/updateOP/${EditingOPatientId}`, OPData);
                alert('Updated Record Successfully')
            } else {
                await axios.post('http://localhost:5000/Opadd', OPData);
                alert('Added Data Successfully');
            }


            //After added the data it should view the updated data so that is why i called fetchOPDetails and fectTotalOP
            await fetchOPDetails();

            //After added the data modal form should be empty and close after click the add button
            setOPData({ name: "", age: "", gender: "", doctor: "", department: "", visitDate: "", condition: "", contact: null });
            setIsModalOpen1(false);
            setOPatientId(null);

        } catch (err) {
            alert(err.message);
        }
    };

    // Add OutPatients Details
    const handleOPAddRecord = () => {
        setOPData({ name: "", age: "", gender: "", doctor: "", department: "", visitDate: "", condition: "", contact: null });
        setIsEditing(false);
        setIsModalOpen1(true);
    };


    //Handling Edit OP Record
    const handleEditOpatientID = (OPatients) => {
        setOPData(OPatients);
        setIsEditing(true);
        setOPatientId(OPatients._id);
        setIsModalOpen1(true);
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
            } catch (err) {
                alert(err.message);
            }
        }
    };

    //OutPatient-Data fetch from modal
    const handleOutpatientData = (e) => {
        setOPData({ ...OPData, [e.target.name]: e.target.value });
    }

    //Close modal1 for OP
    const closeModal1 = () => {
        setIsModalOpen1(false);
    };


    //Form Validation
    //const [OPData, setOPData] = useState({ name: "", age: "", gender: "", doctor: "", department: "", visitDate: "", condition: "", contact: null });

    const Validation = () => {
        if (!OPData.name.trim()) {
            alert("Fill the Name")
            return false;
        }
        if (!OPData.age.trim()) {
            alert("Fill the Age")
            return false;
        }
        if (!OPData.gender) {
            alert("Select the Gender")
            return false;
        }
        if (!OPData.doctor) {
            alert("Select the Doctor")
            return false;
        }
        if (!OPData.department) {
            alert("Select the Department")
            return false;
        }

        if (!OPData.visitDate) {
            alert("Select the Visited Date")
            return false;
        }
        if (!OPData.condition) {
            alert("Fill the Condition")
            return false;
        }
        return true;
    }

    return <>
        <div className="section-header">
            <h4>Out-Patients Record</h4>
            <input type="search" placeholder='Search here' className="form-control" id="searchsection" onChange={handleSearchOP} />
            <button type="button" className="btn btn-outline-success btn-sm" onClick={handleOPAddRecord}>Add Patients</button>
            <Link to='/maindashboard' className="btn btn-outline-primary btn-sm">Dashboard</Link>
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
                            <th scope="col">Contact</th>
                            <th scope="col">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {CurrentPost.map((OPatients, index) => (
                            <tr key={index}>
                                <th scope="row">{indexOfFirstPage + index + 1}</th>
                                <td>{OPatients.name}</td>
                                <td>{OPatients.age}</td>
                                <td>{OPatients.gender}</td>
                                <td>{OPatients.doctor}</td>
                                <td>{OPatients.department}</td>
                                <td>{OPatients.visitDate}</td>
                                <td>{OPatients.condition}</td>
                                <td>{OPatients.contact}</td>
                                <td>
                                    <button type="button" className="btn btn-outline-success btn-sm" id="edit" onClick={() => handleEditOpatientID(OPatients)}><i className="bi bi-pencil-square"></i></button>
                                    <button type="button" className="btn btn-outline-danger btn-sm" onClick={() => handleDeleteOP(OPatients._id)}><i className="bi bi-trash-fill"></i></button>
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
                {IsModalOpen1 && (
                    <div className='modal'>
                        <div className='modal-content'>
                            <span className="close" onClick={closeModal1}>&times;</span>
                            <h2>Out-Patients Record</h2>
                            <div className="inputgroup">
                                <label>Full Name :</label>
                                <input type="text" name='name' value={OPData.name} onChange={handleOutpatientData} />
                            </div>
                            <div className="inputgroup">
                                <label>Age :</label>
                                <input type="number" name='age' value={OPData.age} onChange={handleOutpatientData} />
                            </div>
                            <div className="inputgroup">
                                <label>Gender :</label>
                                <input type="text" name='gender' value={OPData.gender} onChange={handleOutpatientData} />
                            </div>
                            <div className="inputgroup">
                                <label>Doctor :</label>
                                <select className="docselect" name="doctor" value={OPData.doctor} onChange={handleOutpatientData}>
                                    <option value="">Select Doctor</option>
                                    {DocDropDown.map((doc, index) => (
                                        <option key={index} value={doc}>{doc}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="inputgroup">
                                <label>Department :</label>
                                <select className="deptselect" name="department" value={OPData.department} onChange={handleOutpatientData}>
                                    <option>Department</option>
                                    {DeptDropDown.map((dept, index) => (
                                        <option key={index} value={dept}>{dept}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="inputgroup">
                                <label>VisitDate :</label>
                                <input type="date" name='visitDate' value={OPData.visitDate} onChange={handleOutpatientData} />
                            </div>
                            <div className="inputgroup">
                                <label>Condition :</label>
                                <input type="text" name='condition' value={OPData.condition} onChange={handleOutpatientData} />
                            </div>
                            <div className="inputgroup">
                                <label>Contact :</label>
                                <input type="number" name='contact' value={OPData.contact} onChange={handleOutpatientData} />
                            </div>
                            <button type="button" className="btn btn-success" onClick={AddOPList}>{IsEditing ? "Update" : "Add"}</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    </>
}

export default OutPatientsDetails