import { useState, useEffect } from "react";
import axios from "axios";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";

function InPatientsPie() {

    const [InpatientsData, setInpatientsdata] = useState([]);

    useEffect(() => {

        const fetchInpatientsDetails = async () => {
            try {
                const res = await axios.get('http://localhost:5000/InpatientDetails');
                const data = res.data;
                const summary = [
                    { name: "Stable", value: data.filter(a => a.condition === "Stable").length },
                    { name: "Under Observation", value: data.filter(a => a.condition === "Under Observation").length },
                    { name: "Recovering", value: data.filter(a => a.condition === "Recovering").length },
                    { name: "Critical", value: data.filter(a => a.condition === "Critical").length },
                ];
                setInpatientsdata(summary);
            } catch (err) {
                alert(err.message);
            }

        }

        fetchInpatientsDetails();

    }, []);

    const barColors = ['#00bd97', '#FF8042','#FFBB28', '#e71818ff'];

    return <>
        <div className="inpatientBarChart">
            <h5>In-Patients Condition Overview</h5>
            <ResponsiveContainer width="100%" height={500}>
                <BarChart data={InpatientsData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" tick={{ fill: '#fff' }} />
                    <YAxis allowDecimals={false} tick={{ fill: '#fff' }} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="value">
                        {InpatientsData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={barColors[index % barColors.length]} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    </>
}

export default InPatientsPie;