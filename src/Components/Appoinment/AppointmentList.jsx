import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function AppointmentDetails() {

    const [AppointmentDetails, setAppointmentDetails] = useState([]);
    const [APFiltered, setAPFiltered] = useState([]);
    const [APModalopen, setAPModalopen] = useState(false);
    const [APData, setAPData] = useState({ name: "", doctor: "", date: "", timing: "", status: "", Condition: "", Contact: "", gender: "", age: null });
    const [IsEditing, setIsEditing] = useState(false);
    const [EditingAP, setEditingAP] = useState(null);
    const [DocDropDown, setDocDropDown] = useState([]);

    const [currentPage, setCurrentPage] = useState(1);
    const [PostPerPage, setPostPerPage] = useState(10);

    //Function for Pagnation

    const indexOfLastPage = currentPage * PostPerPage;
    const indexOfFirstPage = indexOfLastPage - PostPerPage;

    const currentPost = APFiltered.slice(indexOfFirstPage, indexOfLastPage);
    const totalPage = Math.ceil(APFiltered.length / PostPerPage);

    const handlePageChange = (page) => {
        setCurrentPage(page);
    }

    //Fetching Appointments Details and Status ------------------------------------------------------------------------------->

    const fetchAPDetails = async () => {
        try {
            const res = await axios.get('http://localhost:5000/appointmentdetails');
            setAppointmentDetails(res.data);
            setAPFiltered(res.data);
        } catch (err) {
            alert(err.message);
        }
    }

    useEffect(() => {
        fetchAPDetails();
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

    //The below function helps to search Appointment in search field ----------------------------------------------------------->
    const handlesearchAP = (e) => {
        const searchText = e.target.value.toLowerCase();
        const filteredData = AppointmentDetails.filter((APL) =>
            APL.name.toLowerCase().includes(searchText));
        setAPFiltered(filteredData);
    };


    //Add Appointment Details
    const handleAPAddRecord = () => {
        setAPData({ name: "", doctor: "", date: "", timing: "", status: "", Condition: "", Contact: "", gender: "", age: null });
        setAPModalopen(true);
    }

    //Appointment-Data fetch from Modal
    const handleAPData = (e) => {
        setAPData({ ...APData, [e.target.name]: e.target.value });
    }

    //Close Modal for Appointment
    const closeModalAP = () => {
        setAPModalopen(false);
    }

    //Handling Edit AP Record
    const handleEditAPID = (APLists) => {
        setAPData(APLists);
        setIsEditing(true);
        setEditingAP(APLists._id);
        setAPModalopen(true);
    }


    //Fetching the AP details from modal and add in backend server mongoDB --------------------------------------------------->
    const AddAPList = async () => {
        try {

            if (!Validation()) {
                return
            }

            if (IsEditing) {
                await axios.patch(`http://localhost:5000/updateappointment/${EditingAP}`, APData);
                alert('Updated Record Successfully');
            } else {
                await axios.post('http://localhost:5000/addappointment', APData);
                alert('Added Data Successfully');
            }

            await fetchAPDetails();

            setAPData({ name: "", doctor: "", date: "", timing: "", status: "", Condition: "", Contact: "", gender: "", age: null });
            setAPModalopen(false);
            setEditingAP(null);
        } catch (err) {
            alert(err.message);
        }
    };

    //Below Function helps to delete record in Appointment list
    const handleDeleteAP = async (id) => {
        const confirmDate = window.confirm(`Are you sure want to delete this Appointment ?`);
        if (confirmDate) {
            try {
                await axios.delete(`http://localhost:5000/appointmentdelete/${id}`);
                const UpdateAPList = AppointmentDetails.filter((APList) => APList._id !== id);
                setAppointmentDetails(UpdateAPList);
                setAPFiltered(UpdateAPList);
            } catch (err) {
                alert(err.message);
            }
        }
    };

    //Form Validation Function
    //name: "", doctor: "", date: "", timing: "", status: "" , Condition: "", Contact: "",gender:"",age:null 

    const Validation = () => {
        if (!APData.name.trim()) {
            alert("Fill the Name")
            return false;
        }
        if (!APData.age) {
            alert("Fill the Age")
            return false;
        }
        if (!APData.gender) {
            alert("Select The Gender")
            return false;
        }
        if (!APData.doctor) {
            alert("Select The Doctor")
            return false;
        }
        if (!APData.date) {
            alert("Select the Date")
            return false;
        }
        if (!APData.timing) {
            alert("Select Timing")
            return false;
        }
        if (!APData.status) {
            alert("Select the Status")
            return false;
        }
        if (!APData.Condition) {
            alert("Fill the Condition")
            return false;
        }

        return true;
    }

    return <>
        <div className="section-header">
            <h4>Appointments List</h4>
            <input type="search" placeholder='Search here' className="form-control" id="searchsection" onChange={handlesearchAP} />
            <button type="button" className="btn btn-outline-success btn-sm" onClick={handleAPAddRecord}>Add Patients</button>
            <Link to='/maindashboard' className="btn btn-outline-primary btn-sm">Dashboard</Link>
        </div>

        <div className='AppointmentDetails'>
            <div className='TableContainerAP'>
                <table className="table table-hover" id='APTable'>
                    <thead>
                        <tr>
                            <th scope="col">#</th>
                            <th scope="col">Name</th>
                            <th scope="col">Age</th>
                            <th scope="col">Gender</th>
                            <th scope="col">Doctor</th>
                            <th scope="col">Date</th>
                            <th scope="col">Timing</th>
                            <th scope="col">Condition</th>
                            <th scope="col">Contact</th>
                            <th scope="col">Status</th>
                            <th scope="col">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {currentPost.map((APDetails, index) => (
                            <tr key={index}>
                                <th scope="row">{indexOfFirstPage + index + 1}</th>
                                <td>{APDetails.name}</td>
                                <td>{APDetails.age}</td>
                                <td>{APDetails.gender}</td>
                                <td>{APDetails.doctor}</td>
                                <td>{APDetails.date}</td>
                                <td>{APDetails.timing}</td>
                                <td>{APDetails.Condition}</td>
                                <td>{APDetails.Contact}</td>
                                <td>{APDetails.status}</td>
                                <td>
                                    <button type="button" className="btn btn-outline-success btn-sm" id="edit" onClick={() => handleEditAPID(APDetails)}><i className="bi bi-pencil-square"></i></button>
                                    <button type="button" className="btn btn-outline-danger btn-sm" onClick={() => handleDeleteAP(APDetails._id)}><i className="bi bi-trash-fill"></i></button>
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
                                <label>Age :</label>
                                <input type="number" name='age' value={APData.age} onChange={handleAPData} />
                            </div>
                            <div className="inputgroup">
                                <label>Gender :</label>
                                <select className="docselect" name="gender" value={APData.gender} onChange={handleAPData}>
                                    <option value="">Select Gender</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                </select>
                            </div>
                            <div className="inputgroup">
                                <label>Doctor :</label>
                                <select className="docselect" name="doctor" value={APData.doctor} onChange={handleAPData}>
                                    <option value="">Select Doctor</option>
                                    {DocDropDown.map((doc, index) => (
                                        <option key={index} value={doc}>{doc}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="inputgroup">
                                <label>Date :</label>
                                <input type="date" name='date' value={APData.date} onChange={handleAPData} />
                            </div>
                            <div className="inputgroup">
                                <label>Timing :</label>
                                <input type="text" name='timing' value={APData.timing} onChange={handleAPData} />
                            </div>
                            <div className="inputgroup">
                                <label>Condition :</label>
                                <input type="text" name='Condition' value={APData.Condition} onChange={handleAPData} />
                            </div>
                            <div className="inputgroup">
                                <label>Contact :</label>
                                <input type="number" name='Contact' value={APData.Contact} onChange={handleAPData} />
                            </div>
                            <div className="inputgroup">
                                <label>Status :</label>
                                <select className="deptselect" name="status" value={APData.status} onChange={handleAPData}>
                                    <option>Select Status</option>
                                    <option value="Completed">Completed</option>
                                    <option value="Pending">Pending</option>
                                    <option value="Cancelled">Cancelled</option>
                                </select>
                            </div>
                            <button type="button" className="btn btn-success" onClick={AddAPList}>{IsEditing ? "Update" : "Add"}</button>
                        </div>
                    </div>
                )}
            </div>
            <div className="Pagnation">
                <button className="btn btn-success custombtn" onClick={() => { handlePageChange(1) }}>First</button>
                <button className="btn btn-success custombtn" onClick={() => { handlePageChange(currentPage - 1) }}>Previous</button>
                <button className="btn btn-success custombtn" onClick={() => { handlePageChange(currentPage + 1) }}>Next</button>
                <button className="btn btn-success custombtn" onClick={() => { handlePageChange(totalPage) }}>Last</button>
            </div>
        </div>
    </>
}

export default AppointmentDetails;