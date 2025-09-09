import { Link } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import axios from "axios";

function DoctorCards() {

    const [APModalopen, setAPModalopen] = useState(false);
    const [DocDropDown, setDocDropDown] = useState([]);
    const [APData, setAPData] = useState({ name: "", doctor: "", date: "", timing: "", status: "", Condition: "", Contact: "", gender: "", age: null });
    const navigate = useNavigate();


    
    const DoctorDropDown = async () => {
        try {
            const res = await axios.get('http://localhost:5000/docdropdown');
            setDocDropDown(res.data);
        } catch (err) {
            alert(err.message);
        }
    }

    useEffect(() => {
        DoctorDropDown();
    }, []);

    //AddAPList

    const AddAPList = async () => {
        try {
            await axios.post('http://localhost:5000/addappointment', APData);

            setAPData({ name: "", doctor: "", date: "", timing: "", status: "", Condition: "", Contact: "", gender: "", age: null });
            setAPModalopen(false);
            alert('Appointment Booked');
            navigate('/');
        } catch (err) {
            alert(err.message);
        }
    }

    //Add Appointment Details
    const handleAPAddRecord = () => {
        setAPData({ name: "", doctor: "", date: "", timing: "", status: "", Condition: "", Contact: "", gender: "", age: null });
        setAPModalopen(true);
    }

    //Close Modal for Appointment
    const closeModalAP = () => {
        setAPModalopen(false);
    }

    //Appointment-Data fetch from Modal
    const handleAPData = (e) => {
        setAPData({ ...APData, [e.target.name]: e.target.value });
    }


    return <>
        <div className="headingdocpage1">
            <div className="headingdocpage">
                <Link to='/'>
                    <img src="Medivista Logo\ChatGPT Image Aug 13, 2025, 12_36_28 AM.png" alt="logo" className="DoctorPageLogo" />
                </Link>
                <p className="findadoc">Find A Doctor</p>
            </div>
            <div className="subtitle">
                <p>Connect with Trusted Healthcare Experts for Personalized Care</p>
            </div>

            <div className="empty">

            </div>
        </div>

        <div className="doctorcard">
            <img src="Doctorsimages\360_F_707893394_5DEhlBjWOmse1nyu0rC9T7ZRvsAFDkYC.jpg" className="doctorimages" />
            <div className="doctorcardwrapper">
                <p className="doctortag">Dr. Tharun</p>
                <p className="doctortag">General Surgery</p>
                <p className="doctortag">10 Years Experience</p>
                <p className="doctortag">MBBS</p>
                <hr />
                <p className="doctortag">Timing : 10.30AM | Hindi, English, Tamil | Chennai</p>
                <hr />
                <button type="button" className="btn btn-success">Call</button><br /><br />
                <button type="button" className="btn btn-success" onClick={handleAPAddRecord}>Book Appoinment</button>
            </div>
        </div>

        <div className="doctorcard">
            <img src="Doctorsimages\istockphoto-177373093-612x612.jpg" className="doctorimages" />
            <div className="doctorcardwrapper">
                <p className="doctortag">Dr. Sheroo</p>
                <p className="doctortag">Gynecology</p>
                <p className="doctortag">15 Years Experience</p>
                <p className="doctortag">MBBS</p>
                <hr />
                <p className="doctortag">Timing : 11.30 - 16.00 | Hindi, English, Tamil | Chennai</p>
                <hr />
                <button type="button" className="btn btn-success">Call</button><br /><br />
                <button type="button" className="btn btn-success" onClick={handleAPAddRecord}>Book Appoinment</button>
            </div>
        </div>

        <div className="doctorcard">
            <img src="Doctorsimages\pngtree-indian-doctor-woman-smiling-at-camera-png-image_12531120.png" className="doctorimages" />
            <div className="doctorcardwrapper">
                <p className="doctortag">Dr. Goswami</p>
                <p className="doctortag">Pediatrics</p>
                <p className="doctortag">20 Years Experience</p>
                <p className="doctortag">MBBS, Pediatrics</p>
                <hr />
                <p className="doctortag">Timing : 16.30 - 18.00 | Hindi, English, Tamil | Chennai</p>
                <hr />
                <button type="button" className="btn btn-success">Call</button><br /><br />
                <button type="button" className="btn btn-success" onClick={handleAPAddRecord}>Book Appoinment</button>
            </div>
        </div>

        <div className="doctorcard">
            <img src="Doctorsimages\360_F_114892812_Va0KWhvmSUOoYNEoHCAOJ8uYXzBiD8vY.jpg" className="doctorimages" />
            <div className="doctorcardwrapper">
                <p className="doctortag">Dr.Shakthi</p>
                <p className="doctortag">Renal Science</p>
                <p className="doctortag">18 Years Experience</p>
                <p className="doctortag">MBBS, MD</p>
                <hr />
                <p className="doctortag">Timing : 10.00 - 15.00 | Hindi, English, Tamil | Chennai</p>
                <hr />
                <button type="button" className="btn btn-success">Call</button><br /><br />
                <button type="button" className="btn btn-success" onClick={handleAPAddRecord}>Book Appoinment</button>
            </div>
        </div>

        <div className="doctorcard">
            <img src="Doctorsimages\an-pakistani-male-doctor-on-isolated-transparent-background-png.webp" className="doctorimages" />
            <div className="doctorcardwrapper">
                <p className="doctortag">Dr. Sudhir</p>
                <p className="doctortag">Cardiac Science</p>
                <p className="doctortag">25 Years Experience</p>
                <p className="doctortag">MBBS, MD</p>
                <hr />
                <p className="doctortag">Timing : 9.30AM - 19.00 | Hindi, English, Tamil | Chennai</p>
                <hr />
                <button type="button" className="btn btn-success">Call</button><br /><br />
                <button type="button" className="btn btn-success" onClick={handleAPAddRecord}>Book Appoinment</button>
            </div>
        </div>

        {APModalopen && (
            <div className='modal'>
                <div className='modal-content'>
                    <span className="close" onClick={closeModalAP}>&times;</span>
                    <h2>Appointment Record</h2>
                    <div className="inputgroup">
                        <label>Full Name :</label>
                        <input type="text" name='name' value={APData.name} onChange={handleAPData} />
                    </div>
                    <div className="inputgroup">
                        <label>Age :</label>
                        <input type="number" name='age' value={APData.age} onChange={handleAPData} />
                    </div>
                    <div className="inputgroup">
                        <label>Gender :</label>
                        <select className="docselect" name="gender" value={APData.gender} onChange={handleAPData}>
                            <option value="">Select Gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                        </select>
                    </div>
                    <div className="inputgroup">
                        <label>Doctor :</label>
                        <select className="docselect" name="doctor" value={APData.doctor} onChange={handleAPData}>
                            <option value="">Select Doctor</option>
                            {DocDropDown.map((doc, index) => (
                                <option key={index} value={doc}>{doc}</option>
                            ))}
                        </select>
                    </div>
                    <div className="inputgroup">
                        <label>Date :</label>
                        <input type="date" name='date' value={APData.date} onChange={handleAPData} />
                    </div>
                    <div className="inputgroup">
                        <label>Timing :</label>
                        <input type="text" name='timing' value={APData.timing} onChange={handleAPData} />
                    </div>
                    <div className="inputgroup">
                        <label>Condition :</label>
                        <input type="text" name='Condition' value={APData.Condition} onChange={handleAPData} />
                    </div>
                    <div className="inputgroup">
                        <label>Contact :</label>
                        <input type="number" name='Contact' value={APData.Contact} onChange={handleAPData} />
                    </div>
                    <button type="button" className="btn btn-success" onClick={AddAPList}>Book Appointment</button>
                </div>
            </div>
        )}

        <div className="contactus">
            <h4 className="contactheading">You can reach Us :</h4>
            <div className="contactWrap">
                <img src="Medivista Logo\ChatGPT Image Aug 13, 2025, 12_36_28 AM.png" alt="logo" className="logoIcon" />
                <div className="contact1">
                    <p>Emergency Number</p>
                    <p>2207</p>
                </div>
                <div className="contact1">
                    <p>Medivista LifeLine Internation</p>
                    <p>+91 4043442207</p>
                </div>
                <div className="contact1">
                    <p>Health Help Line</p>
                    <p>1860-500-2207</p>
                </div>
            </div>
        </div>

        <div className="aboutus">
            <div className="aboutus1">
                <h5 className="aboutUsHeading">Discover Medivista</h5>
                <p>Overview</p>
                <p>Vision & Mission</p>
                <p>Apollo Anthem</p>
                <p>Leadership</p>
                <p>Our Group Brands</p>
                <p>Awards & Accolades</p>
                <p>Alliances</p>
                <p>Achievements & Milestones</p>
                <p>A Day at Apollo</p>
                <p>Careers</p>
            </div>

            <div className="aboutus1">
                <h5 className="aboutUsHeading">Find Hospital</h5>
                <p>Ahmedabad</p>
                <p>Aragonda</p>
                <p>Bhopal</p>
                <p>Bangalore</p>
                <p>baneshwar</p>
                <p>Bilaspur</p>
                <p>Chennai</p>
                <p>Delhi</p>
                <p>Guwahati</p>
                <p>Hyderabad</p>

            </div>

            <div className="aboutus1">
                <h5 className="aboutUsHeading">Medical Services</h5>
                <p>Cardiac Sciences</p>
                <p>Oncology</p>
                <p>Neurosciences</p>
                <p>Gastroenterology</p>
                <p>Urology</p>
                <p>OrganTransplantation</p>
                <p>Pulmonology</p>
                <p>Obtestrics & Gynaecology</p>
                <p>Internal Medicine</p>
                <p>Vascular Surgery</p>
            </div>

            <div className="aboutus1">
                <h5 className="aboutUsHeading">Academics & Research</h5>
                <p>The Apollo University, Chittoor</p>
                <p>Apollo Research and Innovations (ARI)</p>
                <p>Apollo Hospitals Educational & Research Foundation (AHERF)</p>
                <p>Recognized Research Papers</p>
                <p>Apollo Medskills</p>
                <p>Apollo Simulation Centre</p>
                <p>Apollo Research Academy</p>
                <p>Apollo Excellence Report</p>
                <p>New in Medicine</p>
                <p>Honors List</p>
            </div>

            <div className="aboutus1">
                <h5 className="aboutUsHeading">Health Library</h5>
                <p>Diseases and Conditions</p>
                <p>Amyotrophic Lateral Sclerosis (ALS)</p>
                <p>Bone Marrow Transplant</p>
                <p>Colorectal Cancer</p>
                <p>Coronary Artery Disease</p>
                <p>Leukemia</p>
                <p>Liver Cirrhosis</p>
                <p>Osteoarthritis</p>
                <p>PCOD/PCOS</p>
                <p>Parkinson's Disease</p>

            </div>

            <div className="aboutus1">
                <h5 className="aboutUsHeading">Symptoms Guided</h5>
                <p>Acute Chest Pain</p>
                <p>Hemoptysis (Coughing up Blood)</p>
                <p>Excessive Urination</p>
                <p>Blurred Vision</p>
                <p>Paralysis or Severe Numbness</p>
                <p>Cervical lymphadenopathy</p>
                <p>Esophoria</p>
                <p>Gastrointestinal or Uncontrolled Bleeding</p>
                <p>Adult jaundice</p>
                <p>View All</p>
            </div>
        </div>

        <div className="bottom">
            <p>© 2025 Medivista. All rights reserved.</p>
        </div>
    </>
}

export default DoctorCards;