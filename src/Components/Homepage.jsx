import { useState } from "react";
import { Link } from "react-router-dom";

function HomePage() {

    return <>
        <div className="Hompage">
            <nav className="navbar navbar-expand-lg navbar-light bg-light custom-navbar">
                <div className="container-fluid">
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className="nav-item custom-navitems">
                                <h4>Medivista Hospital</h4>
                            </li>
                        </ul>
                        <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                            <li className="nav-item custom-navitems">
                                <Link to='/register' className="nav-link">SignUp</Link>
                            </li>
                            <li className="nav-item custom-navitems">
                                <Link to='/login' className="nav-link">SignIn</Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
            <div id="carouselExampleInterval" className="carousel slide" data-bs-ride="carousel">
                <div className="carousel-inner">
                    <div className="carousel-item active" data-bs-interval="5000">
                        <img src="wp1848587-hospital-wallpapers.jpg" className="d-block w-100" alt="..." id="carouselIcon" />
                    </div>
                </div>
            </div>
            <div className="AppointmentBtn">
                <Link to='/doctorscards'><button className="appbtn">Book an Appoinment</button></Link>
            </div>

            <div className="headingCenterofexcellence">
                <h4>Our Centre Of Clinical Excellence</h4>
            </div>
            <div className="carousel2">
                <div id="carouselExampleInterval2" className="carousel slide" data-bs-ride="carousel">
                    <div className="carousel-inner">
                        <div className="carousel-item active" data-bs-interval="2000">
                            <img src="Cards Images\cardiac-science.jpg" className="d-block w-100" alt="..." id="carousel2Icons" />
                            <div className="Caption1">
                                <p>Powered by Cardiac Science, our hospital delivers state-of-the-art cardiac care and reliable emergency response for better heart health.</p>
                            </div>
                        </div>
                        <div className="carousel-item" data-bs-interval="2000">
                            <img src="Cards Images\360_F_536857140_lOshfbHtd5tvm7qiJnGTjCYrbNWq9kDq.jpg" className="d-block w-100" alt="..." id="carousel2Icons" />
                            <div className="Caption1">
                                <p>Our gastroenterology experts deliver advanced diagnosis and treatment for digestive health, ensuring comfort and care every step of the way.</p>
                            </div>
                        </div>
                        <div className="carousel-item">
                            <img src="Cards Images\360_F_941166002_ZAQEbMyLLxwWKEM19xf9yfKNj6MeVFdp.jpg" className="d-block w-100" alt="..." id="carousel2Icons" />
                            <div className="Caption1">
                                <p>Our neurology specialists provide advanced care for brain, spine, and nerve conditions, restoring health and hope.</p>
                            </div>
                        </div>
                        <div className="carousel-item">
                            <img src="Cards Images\doctor-urologist-holding-kidneys-concept-260nw-2096266654.jpg" className="d-block w-100" alt="..." id="carousel2Icons" />
                            <div className="Caption1">
                                <p>Our transplant team delivers life-saving procedures with unmatched expertise and compassion. From fractures to joint replacements, we help you move with confidence.</p>
                            </div>
                        </div>
                        <div className="carousel-item">
                            <img src="Cards Images\3sxuS9.jpg" className="d-block w-100" alt="..." id="carousel2Icons" />
                            <div className="Caption1">
                                <p>From fractures to joint replacements, we help you move with confidence.</p>
                            </div>
                        </div>
                    </div>
                </div>
                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleInterval2" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleInterval2" data-bs-slide="next">
                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Next</span>
                </button>
            </div>

            <div className="headingHistory">
                <h4>Hospital History</h4>
            </div>
            <div className="History">
                <p><strong>Medivista Multispeciality Hospital - Excellence in Every Heartbeat</strong><br /><br />
                    Established in 2010, Medivista Multispeciality Hospital has been at the forefront of delivering advanced medical care with compassion. Our journey began with a vision to create a healthcare institution where cutting-edge technology meets world-class expertise, ensuring the highest quality treatment for every patient.
                    With state-of-the-art infrastructure, globally trained specialists, and a commitment to innovation, Medivista has grown into one of the region's most trusted healthcare providers. From preventive care to complex surgeries, our holistic approach focuses on healing not just the body, but also the mind and soul.<br /><br />
                    <strong><i>Our Promise: Your health, our priority - every single day.</i></strong></p>
            </div>

            <div className="headingHospital">
                <h4>Medivista Hospital</h4>
            </div>

            <div className="Hospitals">
                <div className="item">
                    <img src="Hospitals\hospital.png" className="HospitalIcon" />
                    <div className="textwrapper">
                        <p className="Headingpara">1000 + Doctors</p>
                        <p className="HeadingPara2">Leading Medical Experts Providing Exception Care Across India.</p>
                    </div>
                </div>
                <div className="item">
                    <img src="Hospitals\stethoscope.png" className="HospitalIcon" />
                    <div className="textwrapper">
                        <p className="Headingpara">2000 + Diagnostic Centers</p>
                        <p className="HeadingPara2">Precision Diagnostic Accessible Across India.</p>
                    </div>
                </div>
                <div className="item">
                    <img src="Hospitals\diagnostic.png" className="HospitalIcon" />
                    <div className="textwrapper">
                        <p className="Headingpara">700+ Clinics</p>
                        <p className="HeadingPara2">Largest Clinics Network India, Bringing Quality Care Closer to You.</p>
                    </div>
                </div>
                <div className="item">
                    <img src="Hospitals\clinic.png" className="HospitalIcon" />
                    <div className="textwrapper">
                        <p className="Headingpara">5000+ Locations</p>
                        <p className="HeadingPara2">Expanding Healthcare Services Across India.</p>
                    </div>
                </div>
                <div className="item">
                    <img src="Hospitals\location.png" className="HospitalIcon" />
                    <div className="textwrapper">
                        <p className="Headingpara">3000+ Pharmacy</p>
                        <p className="HeadingPara2">Ensuring Seemless Access to Medicines Across the Nation.</p>
                    </div>
                </div>
                <div className="item">
                    <img src="Hospitals\pharmacy.png" className="HospitalIcon" />
                    <div className="textwrapper">
                        <p className="Headingpara">74 Hospitals</p>
                        <p className="HeadingPara2">India's Largest Private Hospital, Network, Delivering Advanced Healthcare.</p>
                    </div>
                </div>
            </div>
            <div className="headingfeedback">
                <h4>Patients Feedback</h4>
            </div>
            <div className="infinte-Marque">
                <div className="feebackContainer">
                    <div className="feedback">
                        <img src="Paitents\1707287209044-Delving-into-Doctor-Patient-Ratio.webp" className="PatientsImages" />
                        <p>The treatment was quick and efficient</p>
                    </div>
                    <div className="feedback">
                        <img src="Paitents\female-nurse-injecting-needle-hand-260nw-2194671131.jpg" className="PatientsImages" />
                        <p>Staff were very polite and helpful</p>
                    </div>
                    <div className="feedback">
                        <img src="Paitents\indian-female-doctor-white-coat-260nw-2533478203.jpg" className="PatientsImages" />
                        <p>The hospital was clean and well-maintained.</p>
                    </div>
                    <div className="feedback">
                        <img src="Paitents\istockphoto-1180917270-612x612.jpg" className="PatientsImages" />
                        <p>The doctor explained everything clearly</p>
                    </div>
                    <div className="feedback">
                        <img src="Paitents\istockphoto-1395160860-612x612.jpg" className="PatientsImages" />
                        <p>"Nursing staff provided excellent care."</p>
                    </div>
                    <div className="feedback">
                        <img src="Paitents\istockphoto-1418999473-612x612.jpg" className="PatientsImages" />
                        <p>"All medicines were available in the pharmacy."</p>
                    </div>

                    {/* Duplicate for smooth scroll */}
                    <div className="feedback">
                        <img src="Paitents\1707287209044-Delving-into-Doctor-Patient-Ratio.webp" className="PatientsImages" />
                        <p>The treatment was quick and efficient</p>
                    </div>
                    <div className="feedback">
                        <img src="Paitents\female-nurse-injecting-needle-hand-260nw-2194671131.jpg" className="PatientsImages" />
                        <p>Staff were very polite and helpful</p>
                    </div>
                    <div className="feedback">
                        <img src="Paitents\indian-female-doctor-white-coat-260nw-2533478203.jpg" className="PatientsImages" />
                        <p>The hospital was clean and well-maintained.</p>
                    </div>
                    <div className="feedback">
                        <img src="Paitents\istockphoto-1180917270-612x612.jpg" className="PatientsImages" />
                        <p>The doctor explained everything clearly</p>
                    </div>
                    <div className="feedback">
                        <img src="Paitents\istockphoto-1395160860-612x612.jpg" className="PatientsImages" />
                        <p>"Nursing staff provided excellent care."</p>
                    </div>
                    <div className="feedback">
                        <img src="Paitents\istockphoto-1418999473-612x612.jpg" className="PatientsImages" />
                        <p>"All medicines were available in the pharmacy."</p>
                    </div>
                </div>
            </div>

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

        </div>

    </>

}

export default HomePage;