import { Link, useNavigate } from "react-router-dom";
import axios from 'axios';
import { useState } from "react";

function RegisterPage() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleChangeName = (e) => {
        setName(e.target.value);
    }

    const handleChangeEmail = (e) => {
        setEmail(e.target.value);
    }

    const handleChangePassword = (e) => {
        setPassword(e.target.value);
    }


    const handleSumbit = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post("http://localhost:5000/admin/register", {
                name, email, password
            });
            alert(res.data.message);
            navigate('/login');
        } catch (err) {
            alert(err.message);
        }
    }


    return <>
        <div className="regandlogin">
            <img src="Medivista Logo\ChatGPT Image Aug 13, 2025, 12_36_28 AM.png" alt="logo" className="regandloginimg" />
            <div className="signuppage">
                <form onSubmit={handleSumbit}>
                    <div class="mb-3">
                        <label for="Username" class="form-label">UserName</label>
                        <input type="text" class="form-control" id="Username" onChange={handleChangeName} />
                    </div>
                    <div class="mb-3">
                        <label for="exampleInputEmail1" class="form-label">Email address</label>
                        <input type="email" class="form-control" id="exampleInputEmail1" onChange={handleChangeEmail} />
                    </div>
                    <div class="mb-3">
                        <label for="exampleInputPassword1" class="form-label">Password</label>
                        <input type="password" class="form-control" id="exampleInputPassword1" onChange={handleChangePassword} />
                    </div>
                    <button type="submit" class="btn btn-primary">SignUp</button><br /><br />
                    <Link to='/'><button type="submit" class="btn btn-primary">Home</button></Link>
                </form>
            </div>
        </div>
    </>
}

export default RegisterPage;