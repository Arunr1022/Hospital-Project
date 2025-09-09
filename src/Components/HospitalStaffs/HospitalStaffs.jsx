import { useState, useEffect } from "react";
import axios from "axios";

function HospitalStaffsCount() {

    const [totalstaffs, setTotalStaffs] = useState(0);

        //Fetching Total Appointment ------------------------------------------------------------------------------------------>
    const fetchTotalStaffs = async () => {
        try{
            const res = await axios.get('http://localhost:5000/totalstaff');
            setTotalStaffs(res.data);
        }catch(err){
            alert(err.message);
        }
    }

    useEffect(()=>{
        fetchTotalStaffs();
    },[]);

    return{totalstaffs}
}

export default HospitalStaffsCount;