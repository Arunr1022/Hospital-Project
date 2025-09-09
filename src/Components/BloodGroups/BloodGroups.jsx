import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function GetBloodGroup() {

    const [getBloodgroup, setGetbloodgroup] = useState([]);
    const [selectedGroup, setSelectedGroup] = useState('');
    const [unitCount, setUnitCount] = useState(0);

    const fetchBloodGroupDetails = async() => {
        try{
            const BGDetails = await axios.get('http://localhost:5000/getBloodGroup');
            setGetbloodgroup(BGDetails.data);
        }catch(err){
            alert(err.message);
        }
    }

    useEffect(()=>{
        fetchBloodGroupDetails();
    },[])

    const handleSelect = (e) => {
        const selected = e.target.value;
        setSelectedGroup(selected);

        const total = getBloodgroup.filter(item => item.bloodGroup === selected).reduce((sum,item) => sum + item.units,0);
        setUnitCount(total);
    };


    return<>
    <div className="blood-container">
        <p>Available Blood Group and Units</p>
        <select  id="bloodGroup" onChange={handleSelect}>
            <option value="">Select Blood Group</option>
            <option value="A+">A+</option>
            <option value="A-">A-</option>
            <option value="B+">B+</option>
            <option value="B-">B-</option>
            <option value="AB+">AB+</option>
            <option value="AB-">AB-</option>
            <option value="O+">O+</option>
            <option value="O-">O-</option>
        </select>

        <p>Blood Group : {selectedGroup} - Total Units : {unitCount}</p>
    </div>
    </>
}

export default GetBloodGroup;