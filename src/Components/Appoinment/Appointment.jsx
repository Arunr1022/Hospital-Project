import { useState, useEffect } from "react";
import axios from "axios";

function AppointmentCount() {

    const [totalAppointment, setTotalAppointment] = useState(0);

        //Fetching Total Appointment ------------------------------------------------------------------------------------------>
    const fetchTotalAP = async () => {
        try{
            const res = await axios.get('http://localhost:5000/totalappointments');
            setTotalAppointment(res.data);
        }catch(err){
            alert(err.message);
        }
    }

    useEffect(()=>{
        fetchTotalAP();
    },[]);

    return{totalAppointment}
}

export default AppointmentCount;