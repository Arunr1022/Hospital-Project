import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function DocDetails() {
    const [docDetails, setDocDetails] = useState([]);
    const [filteredDoctor, setFilteredDoctor] = useState([]);

    const [currentpage, setCurrentPage] = useState(1);
    const [PostPerPage, setPostPerPage] = useState(10);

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


    //The below function helps to search Doctor in search field ----------------------------------------------------------->
    const handleSearchDoc = (e) => {
        const searchDoc = e.target.value.toLowerCase();
        const filteredDocData = docDetails.filter((docs) =>
            docs.name.toLowerCase().includes(searchDoc));
        setFilteredDoctor(filteredDocData);
    };

    //Function for Pagnation

    const indexOfLastPage = currentpage * PostPerPage;
    const indexOfFirstPage = indexOfLastPage - PostPerPage;

    const currentPost = filteredDoctor.slice(indexOfFirstPage,indexOfLastPage);

    const totalPage = Math.ceil(filteredDoctor.length / PostPerPage);

    
    const handlePageChange = (page) => {
        setCurrentPage(page);
    };

    
    return <>
        <div className="section-header">
            <h4>Doctors Availability List</h4>
            <input type="search" placeholder='Search here' className="form-control" id="searchsection" onChange={handleSearchDoc} />
            <Link to='/maindashboard' className="btn btn-outline-primary btn-sm">Dashboard</Link>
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
                            <th scope="col">Contact Num</th>
                            <th scope="col">Timing</th>
                        </tr>
                    </thead>
                    <tbody>
                        {currentPost.map((doctor, index) => (
                            <tr key={index}>
                                <th scope="row">{indexOfFirstPage + index + 1}</th>
                                <td>{doctor.name}</td>
                                <td>{doctor.department}</td>
                                <td>{doctor.availability.days.join(", ")}</td>
                                <td>{doctor.contact}</td>
                                <td>{doctor.availability.timing}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="Pagnation">
                        <button className="btn btn-success custombtn" onClick={()=> {handlePageChange(1)}}>First</button>
                        <button className="btn btn-success custombtn" onClick={()=> {handlePageChange(currentpage - 1)}}>Previous</button>
                        <button className="btn btn-success custombtn" onClick={()=> {handlePageChange(currentpage + 1)}}>Next</button>
                        <button className="btn btn-success custombtn" onClick={()=> {handlePageChange(totalPage)}}>Last</button>
            </div>
        </div>
    </>
}

export default DocDetails;