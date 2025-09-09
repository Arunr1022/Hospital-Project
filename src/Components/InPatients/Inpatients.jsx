import { useState, useEffect } from "react"
import axios from "axios";

function InpatientsCount() {

    const [totalInPatients, setTotalInPatients] = useState(0);


    const fetchInpaitentCount = async () => {
        try {
            const res = await axios.get('http://localhost:5000/totalInpatients');
            setTotalInPatients(res.data)
        } catch (err) {
            alert(err.message);
        }
    };


    useEffect(() => {
        fetchInpaitentCount();
    })
    return {totalInPatients}
}

export default InpatientsCount;