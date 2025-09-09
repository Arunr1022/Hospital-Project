import { useState, useEffect } from "react"
import axios from "axios"

function OutPatientsCount () {

        const [totalOP, setTotalOP] = useState(0);

        const fetchOPCounts = async () => {
            try{
                const res = await axios.get('http://localhost:5000/totalOP');
                setTotalOP(res.data)
            }catch(err){
                alert(err.message);
            }
        }

        useEffect(()=>{
            fetchOPCounts();
        },[]);


    return{totalOP}
}

export default OutPatientsCount