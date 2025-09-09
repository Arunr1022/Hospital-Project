import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";

function adminPage() {

    const [profile, setProfile] = useState({});

    const navigate = useNavigate();

    useEffect(() => {
        const fetchProfile = async () => {
            const token = localStorage.getItem("token");
            try {
                const profileRes = await axios.get("http://localhost:5000/profile", {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setProfile(profileRes.data)
            } catch (err) {
                alert(err.message);
            }
        }
        fetchProfile();
    }, []);

    //Function helps admin to logout the Dashboard. ----------------------------------------------------------------------->
    const LogoutSession = () => {
        localStorage.removeItem("token");
        navigate("/", { replace: true });
    };

    const BackToDashboard = () => {
        navigate("/maindashboard");
    }

    return <>
        <div className="backgroundcoloradmin">
            <div className="profilepage">
                <div className="customProfilePage">
                    <img src="AdminProfile\ChatGPT Image Aug 19, 2025, 12_45_33 AM.png" alt="" className="adminprofile" />
                    <p><h3>{profile?.Users?.name}</h3></p>
                    <div className="admindetails">
                        <p><strong>Email</strong></p>
                        <p>{profile.Users?.email}</p>
                        <p><strong>Phone</strong></p>
                        <p>+1 (123) 456-7890</p>
                        <p><strong>Role</strong></p>
                        <p>SuperAdmin</p>
                    </div>
                    <div className="Dashboard">
                        <button type="button" className="btn btn-primary" onClick={BackToDashboard}>Dashboard</button>
                    </div>
                    <div className="Logoutdiv">
                        <button type="button" className="btn btn-success" onClick={LogoutSession}>Logout</button>
                    </div>
                </div>
            </div>
        </div>

    </>
}

export default adminPage;