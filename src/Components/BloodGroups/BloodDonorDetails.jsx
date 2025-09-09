import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function BloodDonorList() {

    const [BGdonorDetails, setBloodDonorDetails] = useState([]);
    const [BGfiltered, setBGfiltered] = useState([]);
    const [BGModalOpen, setBGModalOpen] = useState(false);
    const [BGData, setBGData] = useState({ name: "", age: "", gender: "", bloodgroup: "", contactNumber: "", email: "", location: "", lastDonationDate: "", medicalConditions: "" });
    const [IsEditing, setIsEditing] = useState(false);
    const [EditingBG, setEditingBG] = useState(null);

    const [CurrentPage, setCurrentPage] = useState(1);
    const [PostPerPage, setPostPerPage] = useState(10);

    const indexOfLastPage = CurrentPage * PostPerPage;
    const indexOfFirstPage = indexOfLastPage - PostPerPage;

    const CurrentPost = BGfiltered.slice(indexOfFirstPage, indexOfLastPage);
    const totalPage = Math.ceil(BGfiltered.length / PostPerPage);

    const handlePageChange = (page) => {
        setCurrentPage(page);
    }



    //Fetching BloodDonor Details and Status ------------------------------------------------------------------------------->

    const fetchBGDetails = async () => {
        try {
            const res = await axios.get('http://localhost:5000/getBGlist');
            setBloodDonorDetails(res.data);
            setBGfiltered(res.data);
        } catch (err) {
            alert(err.message);
        }
    }

    useEffect(() => {
        fetchBGDetails();
    }, []);

    //The below function helps to search BloodDonor in search field ----------------------------------------------------------->
    const handlesearchBG = (e) => {
        const searchText = e.target.value.toLowerCase();
        const filteredData = BGdonorDetails.filter((BGL) =>
            BGL.name.toLowerCase().includes(searchText));
        setBGfiltered(filteredData);
    };


    //Add BloodDonor Details
    const handleBGAddRecord = () => {
        setBGData({ name: "", age: "", gender: "", bloodgroup: "", contactNumber: "", email: "", location: "", lastDonationDate: "", medicalConditions: "" });
        setBGModalOpen(true);
    }

    //BloodDonor-Data fetch from Modal
    const handleBGData = (e) => {
        setBGData({ ...BGData, [e.target.name]: e.target.value });
    }

    //Close Modal for BloodDonor
    const closeModalBG = () => {
        setBGModalOpen(false);
    }

    //Handling Edit BG Record
    const handleEditBGID = (BGLists) => {
        setBGData(BGLists);
        setIsEditing(true);
        setEditingBG(BGLists._id);
        setBGModalOpen(true);
    }


    //Fetching the BG details from modal and add in backend server mongoDB --------------------------------------------------->
    const AddBGList = async () => {
        try {

            if(!Validation()){
                return;
            }

            if (IsEditing) {
                await axios.patch(`http://localhost:5000/updateBGlist/${EditingBG}`, BGData);
                alert('Updated Record Successfully');
            } else {
                await axios.post('http://localhost:5000/addBGlist', BGData);
                alert('Added Data Successfully');

                const emailResponse = await axios.post('http://localhost:5000/sendEmail', {
                    name: BGData.name,
                    email: BGData.email,
                    bloodgroup: BGData.bloodgroup
                });

                alert(emailResponse.data.message);
            }

            await fetchBGDetails();

            setBGData({ name: "", age: "", gender: "", bloodgroup: "", contactNumber: "", email: "", location: "", lastDonationDate: "", medicalConditions: "" });
            setBGModalOpen(false);
            setEditingBG(null);
        } catch (err) {
            alert(err.message);
        }
    };

    //Below Function helps to delete record in BloodDonor list
    const handleDeleteBG = async (id) => {
        const confirmDate = window.confirm(`Are you sure want to delete this Appointment ?`);
        if (confirmDate) {
            try {
                await axios.delete(`http://localhost:5000/deleteBGlist/${id}`);
                const UpdateAPList = BGdonorDetails.filter((BGList) => BGList._id !== id);
                setBloodDonorDetails(UpdateAPList);
                setBGfiltered(UpdateAPList);
            } catch (err) {
                alert(err.message);
            }
        }
    };

    //Form Validation

    //    const [BGData, setBGData] = useState({ name: "", age: "", gender: "", bloodgroup: "", contactNumber: "", email: "", location: "", lastDonationDate: "", medicalConditions: "" });

    const Validation = () => {
        if (!BGData.name.trim()) {
            alert("Fill the Name")
            return false;
        }
        if (!BGData.age.trim()) {
            alert("Fill the Age")
            return false;
        }
        if (!BGData.gender) {
            alert("Select the Gender")
            return false;
        }
        if (!BGData.bloodgroup) {
            alert("Select The Blood Group")
            return false;
        }

        if (!BGData.email) {
            alert("Fill the Email ID")
            return false;
        }
        if (!BGData.location) {
            alert("Fill the Location")
            return false;
        }

        if (!BGData.lastDonationDate) {
            alert("Fill the Donation Date")
            return false;
        }

        if (!BGData.medicalConditions) {
            alert("Fill the Medical Condition")
            return false;
        }

        return true;
    }



    return (
        <>
            <div className="section-header">
                <h4>Blood Donor List</h4>
                <input type="search" placeholder='Search here' className="form-control" id="searchsection" onChange={handlesearchBG} />
                <button type="button" className="btn btn-outline-success btn-sm" onClick={handleBGAddRecord}>Add Donor</button>
                <Link to='/maindashboard' className="btn btn-outline-primary btn-sm">Dashboard</Link>
            </div>

            <div className='BloodDonorList'>
                <div className='TableContainerBG'>
                    <table className="table table-hover" id='BGTable'>
                        <thead>
                            <tr>
                                <th scope="col">#</th>
                                <th scope="col">Name</th>
                                <th scope="col">Age</th>
                                <th scope="col">Gender</th>
                                <th scope="col">Blood Group</th>
                                <th scope="col">Contact Number</th>
                                <th scope="col">email</th>
                                <th scope="col">Location</th>
                                <th scope="col">Last Donation Date</th>
                                <th scope="col">Medical Condition</th>
                                <th scope="col">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {CurrentPost.map((BGDetails, index) => (
                                <tr key={index}>
                                    <th scope="row">{indexOfFirstPage + index + 1}</th>
                                    <td>{BGDetails.name}</td>
                                    <td>{BGDetails.age}</td>
                                    <td>{BGDetails.gender}</td>
                                    <td>{BGDetails.bloodgroup}</td>
                                    <td>{BGDetails.contactNumber}</td>
                                    <td>{BGDetails.email}</td>
                                    <td>{BGDetails.location}</td>
                                    <td>{BGDetails.lastDonationDate}</td>
                                    <td>{BGDetails.medicalConditions}</td>
                                    <td>
                                        <button type="button" className="btn btn-outline-success btn-sm" id="edit" onClick={() => handleEditBGID(BGDetails)}><i className="bi bi-pencil-square"></i></button>
                                        <button type="button" className="btn btn-outline-danger btn-sm" onClick={() => handleDeleteBG(BGDetails._id)}><i className="bi bi-trash-fill"></i></button>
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
                    {BGModalOpen && (
                        <div className='modal'>
                            <div className='modal-content'>
                                <span className="close" onClick={closeModalBG}>&times;</span>
                                <h2>Blood Donor List</h2>
                                <div className="inputgroup">
                                    <label>Full Name :</label>
                                    <input type="text" name='name' value={BGData.name} onChange={handleBGData} />
                                </div>
                                <div className="inputgroup">
                                    <label>Age :</label>
                                    <input type="number" name='age' value={BGData.age} onChange={handleBGData} />
                                </div>
                                <div className="inputgroup">
                                    <label>Gender :</label>
                                    <input type="text" name='gender' value={BGData.gender} onChange={handleBGData} />
                                </div>
                                <div className="inputgroup">
                                    <label>BloodGroup :</label>
                                    <select className="dropdownBG" name="bloodgroup" value={BGData.bloodgroup} onChange={handleBGData}>
                                        <option>Choose Blood Group</option>
                                        <option>A+</option>
                                        <option>A-</option>
                                        <option>O+</option>
                                        <option>O-</option>
                                        <option>AB+</option>
                                        <option>AB-</option>
                                        <option>B+</option>
                                        <option>B-</option>
                                    </select>
                                </div>
                                <div className="inputgroup">
                                    <label>Contact Number :</label>
                                    <input type="number" name='contactNumber' value={BGData.contactNumber} onChange={handleBGData} />
                                </div>
                                <div className="inputgroup">
                                    <label>Email ID :</label>
                                    <input type="text" name='email' value={BGData.email} onChange={handleBGData} />
                                </div>
                                <div className="inputgroup">
                                    <label>Location :</label>
                                    <input type="text" name='location' value={BGData.location} onChange={handleBGData} />
                                </div>
                                <div className="inputgroup">
                                    <label>Last Donation Date :</label>
                                    <input type="date" name='lastDonationDate' value={BGData.lastDonationDate} onChange={handleBGData} />
                                </div>
                                <div className="inputgroup">
                                    <label>Medical Conditon :</label>
                                    <input type="text" name='medicalConditions' value={BGData.medicalConditions} onChange={handleBGData} />
                                </div>
                                <button type="button" className="btn btn-success" onClick={AddBGList}>{IsEditing ? "Update" : "Add"}</button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

export default BloodDonorList;