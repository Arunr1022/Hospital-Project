import { useState, useEffect } from "react";
import axios from "axios";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

function AppointmentPieChart() {

    const [appointmentData, setAppointmentData] = useState([]);

    useEffect(() => {
        const fetchAppointments = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/appointmentdetails`);
                const data = res.data;
                const summary = [
                    { name: 'Completed', value: data.filter(a => a.status === 'Completed').length },
                    { name: 'Pending', value: data.filter(a => a.status === 'Pending').length },
                    { name: 'Cancelled', value: data.filter(a => a.status === 'Cancelled').length }
                ];
                setAppointmentData(summary);
            } catch (err) {
                alert(err.message);
            }
        };

        fetchAppointments();

    }, []);

    const pieColor = ['#00C49F', '#FFBB28', '#FF8042'];

    return <>
        <div className="pieChart">
            <h5>Appointments Overview</h5>
            <PieChart width={300} height={250}>
                <Pie
                    data={appointmentData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    label
                >
                    {appointmentData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={pieColor[index % pieColor.length]} />
                    ))}
                </Pie>
                <Tooltip />
                <Legend />
            </PieChart>
        </div>
    </>
}

export default AppointmentPieChart;