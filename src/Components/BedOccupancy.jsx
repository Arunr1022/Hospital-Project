import InpatientsCount from './InPatients/Inpatients';
import OutPatientsCount from './OutPatients/OutPatients';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { data } from 'react-router-dom';
import { Pie } from 'recharts';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

const options = {
    responsive: true,
    plugins: {
        legend: {
            position: 'top',
            labels : {
                color : '#fff'
            }
        },
        title: {
            display: true,
            text: 'Bed-Occupancy',
            color : '#fff'
        },
    },
    scales: {
        x: {
            ticks: {
                color: '#fff'
            }
        },
        y: {
            ticks: {
                color: '#fff'
            }
        }
    }
};


function BedOccupancyDetails() {

    const { totalInPatients } = InpatientsCount();
    const { totalOP } = OutPatientsCount();
    const totalbeds = 200;


    const data = {
        labels: ['Beds-Occupied', 'Available Beds', 'Total Beds'],
        datasets: [{
            data: [(totalInPatients + totalOP), totalbeds - (totalInPatients+totalOP), totalbeds],
            backgroundColor: [
                'rgb(255, 99, 132)',
                'rgb(54, 162, 235)',
                'rgb(255, 206, 86)'
            ],
        }]
    }

    return <>
        <div className='BedOccupancyPieChart'>
            <Bar options={options} data={data} />
        </div>


    </>
}

export default BedOccupancyDetails;