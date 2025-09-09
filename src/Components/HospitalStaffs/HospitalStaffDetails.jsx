import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function HospitalStaffDetails() {

    const [HospitalStaffDetails, setHospitalStaffDetails] = useState([]);
    const [HSFiltered, setHSFiltered] = useState([]);
    const [HSModalopen, setHSModalopen] = useState(false);
    const [HSData, setHSData] = useState({ name: "", role: "", department: "", experience: "", shift: "", contact: null });
    const [IsEditing, setIsEditing] = useState(false);
    const [EditingHS, setEditingHS] = useState(null);
    const [DepartDropDown, setDepartDropDown] = useState([]);

    const [CurrentPage, setCurrentPage] = useState(1);
    const [PostPerPage, setPostPerPage] = useState(10);

    const indexOfLastPage = CurrentPage * PostPerPage;
    const indexOfFirstPage = indexOfLastPage - PostPerPage;

    const CurrentPost = HSFiltered.slice(indexOfFirstPage, indexOfLastPage);
    const totalPage = Math.ceil(HSFiltered.length / PostPerPage);

    const handlePageChange = (page) => {
        setCurrentPage(page);
    }

    //Fetching HospitalStaff Details and Status ------------------------------------------------------------------------------->

    const fetchHSDetails = async () => {
        try {
            const res = await axios.get('http://localhost:5000/staffdetails');
            setHospitalStaffDetails(res.data);
            setHSFiltered(res.data);
        } catch (err) {
            alert(err.message);
        }
    }

    useEffect(() => {
        fetchHSDetails();
    }, []);

    const DeptDropDown = async () => {
        try {
            const res = await axios.get('http://localhost:5000/deptdropdown');
            setDepartDropDown(res.data);
        } catch (err) {
            alert(err.message);
        }
    }

    useEffect(() => {
        DeptDropDown();
    }, []);

    //The below function helps to search HospitalStaff in search field ----------------------------------------------------------->
    const handlesearchHS = (e) => {
        const searchText = e.target.value.toLowerCase();
        const filteredData = HospitalStaffDetails.filter((HSL) =>
            HSL.name.toLowerCase().includes(searchText));
        setHSFiltered(filteredData);
    };


    //Add HospitalStaff Details
    const handleHSAddRecord = () => {
        setHSData({ name: "", role: "", department: "", experience: "", shift: "", contact: null });
        setHSModalopen(true);
    }

    //HospitalStaff-Data fetch from Modal
    const handleHSData = (e) => {
        setHSData({ ...HSData, [e.target.name]: e.target.value });
    }

    //Close Modal for HospitalStaff
    const closeModalHS = () => {
        setHSModalopen(false);
    }

    //Handling Edit HospitalStaff Record
    const handleEditHSID = (HSLists) => {
        setHSData(HSLists);
        setIsEditing(true);
        setEditingHS(HSLists._id);
        setHSModalopen(true);
    }


    //Fetching the HospitalStaff details from modal and add in backend server mongoDB --------------------------------------------------->
    const AddHSList = async () => {
        try {

            if(!Validation()){
                return;
            }

            if (IsEditing) {
                await axios.patch(`http://localhost:5000/updatestaff/${EditingHS}`, HSData);
                alert('Updated Record Successfully');
            } else {
                await axios.post('http://localhost:5000/addstaffs', HSData);
                alert('Added Data Successfully');
            }

            await fetchHSDetails();

            setHSData({ name: "", role: "", department: "", experience: "", shift: "", contact: null });
            setHSModalopen(false);
            setEditingHS(null);
        } catch (err) {
            alert(err.message);
        }
    };

    //Below Function helps to delete record in HospitalStaff list
    const handleDeleteHS = async (id) => {
        const confirmDate = window.confirm(`Are you sure want to delete this Staff Details ?`);
        if (confirmDate) {
            try {
                await axios.delete(`http://localhost:5000/staffdelete/${id}`);
                const UpdateHSList = HospitalStaffDetails.filter((HSList) => HSList._id !== id);
                setHospitalStaffDetails(UpdateHSList);
                setHSFiltered(UpdateHSList);
            } catch (err) {
                alert(err.message);
            }
        }
    };

    // Form Validation
    //    const [HSData, setHSData] = useState({ name: "", role: "", department: "", experience: "", shift: "", contact: null });

    const Validation = () => {
        if (!HSData.name.trim()) {
            alert("Fill the Name")
            return false;
        }
        if (!HSData.role.trim()) {
            alert("Fill the Role")
            return false;
        }
        if (!HSData.department) {
            alert("Select the Department")
            return false;
        }
        if (!HSData.experience) {
            alert("Fill the Experience")
            return false;
        }
        if (!HSData.shift) {
            alert("Fill the Shift")
            return false;
        }
        return true;
    }

    return <>
        <div className="section-header">
            <h4>Hospital Staff Record</h4>
            <input type="search" placeholder='Search here' className="form-control" id="searchsection" onChange={handlesearchHS} />
            <button type="button" className="btn btn-outline-success btn-sm" onClick={handleHSAddRecord}>Add Staff</button>
            <Link to='/maindashboard' className="btn btn-outline-primary btn-sm">Dashboard</Link>
        </div>

        <div className='HospitalStaffDetails'>
            <div className='TableContainerHS'>
                <table className="table table-hover" id='HPSTable'>
                    <thead>
                        <tr>
                            <th scope="col">#</th>
                            <th scope="col">Name</th>
                            <th scope="col">Role</th>
                            <th scope="col">Department</th>
                            <th scope="col">Experience</th>
                            <th scope="col">Shift Timing</th>
                            <th scope="col">Contact</th>
                            <th scope="col">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {CurrentPost.map((HSDetails, index) => (
                            <tr key={index}>
                                <th scope="row">{indexOfFirstPage + index + 1}</th>
                                <td>{HSDetails.name}</td>
                                <td>{HSDetails.role}</td>
                                <td>{HSDetails.department}</td>
                                <td>{HSDetails.experience}</td>
                                <td>{HSDetails.shift}</td>
                                <td>{HSDetails.contact}</td>
                                <td>
                                    <button type="button" className="btn btn-outline-success btn-sm" id="edit" onClick={() => handleEditHSID(HSDetails)}><i className="bi bi-pencil-square"></i></button>
                                    <button type="button" className="btn btn-outline-danger btn-sm" onClick={() => handleDeleteHS(HSDetails._id)}><i className="bi bi-trash-fill"></i></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className="Pagnation">
                    <button className="btn btn-success custombtn" onClick={() => { handlePageChange(1) }}>First</button>
                    <button className="btn btn-success custombtn" onClick={() => { handlePageChange(CurrentPage - 1) }}>Previous</button>
                    <button className="btn btn-success custombtn" onClick={() => { handlePageChange(CurrentPage + 1) }}>Next</button>
                    <button className="btn btn-success custombtn" onClick={() => { handlePageChange(totalPage) }}>Last</button>
                </div>
                {HSModalopen && (
                    <div className='modal'>
                        <div className='modal-content'>
                            <span className="close" onClick={closeModalHS}>&times;</span>
                            <h2>Hospital Staffs Record</h2>
                            <div className="inputgroup">
                                <label>Full Name :</label>
                                <input type="text" name='name' value={HSData.name} onChange={handleHSData} />
                            </div>
                            <div className="inputgroup">
                                <label>Role :</label>
                                <input type="text" name='role' value={HSData.role} onChange={handleHSData} />
                            </div>
                            <div className="inputgroup">
                                <label>Department :</label>
                                <select className="deptselect" name="department" value={HSData.department} onChange={handleHSData}>
                                    <option>Department</option>
                                    {DepartDropDown.map((Dropdown, index) => (
                                        <option key={index} value={Dropdown}>{Dropdown}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="inputgroup">
                                <label>Experience :</label>
                                <input type="number" name='experience' value={HSData.experience} onChange={handleHSData} />
                            </div>
                            <div className="inputgroup">
                                <label>Shift :</label>
                                <input type="text" name='shift' value={HSData.shift} onChange={handleHSData} />
                            </div>
                            <div className="inputgroup">
                                <label>Contact Number :</label>
                                <input type="number" name='contact' value={HSData.contact} onChange={handleHSData} />
                            </div>
                            <button type="button" className="btn btn-success" onClick={AddHSList}>{IsEditing ? "Update" : "Add"}</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    </>
}

export default HospitalStaffDetails;