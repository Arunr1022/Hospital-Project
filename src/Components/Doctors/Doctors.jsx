import { useState, useEffect } from "react";
import axios from "axios";

function DoctorDetails () {

    //Doctor State Variables
    const [totalDoctors, setTotalDoctors] = useState(0);

    //Fetch Doctor Counts
    useEffect(() => {
        const fetchDocCount = async () => {
            try{
                const Countres = await axios.get("http://localhost:5000/totaldoctors");
                setTotalDoctors(Countres.data.count);
            }catch(err){
                alert(err.message);
            }
        }
        fetchDocCount();
    },[]);

    return{totalDoctors};

}

export default DoctorDetails;