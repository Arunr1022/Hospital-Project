import { Link, useNavigate } from "react-router-dom";
import axios from 'axios';
import { useState } from 'react';

function LoginPage() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleChangeEmail = (e) => {
        setEmail(e.target.value);
    }

    const handleChangePassword = (e) => {
        setPassword(e.target.value);
    }

    const handleSumbit = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post('http://localhost:5000/admin/login', {
                email, password
            });
            localStorage.setItem("token", res.data.token);
            alert("Login Successfully");
            // navigate('/dashboard');
            navigate('/maindashboard');
        } catch (err) {
            alert(err.message);
        }
    }

    return <>
        <div className="regandlogin">
            <img src="Medivista Logo\ChatGPT Image Aug 13, 2025, 12_36_28 AM.png" alt="logo" className="regandloginimg" />
            <div className="signinpage">
                <form onSubmit={handleSumbit}>
                    <div className="mb-3">
                        <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
                        <input type="email" className="form-control" id="exampleInputEmail1" onChange={handleChangeEmail} />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
                        <input type="password" className="form-control" id="exampleInputPassword1" onChange={handleChangePassword} />
                    </div>
                    <button type="submit" className="btn btn-primary">SignIn</button><br /><br />
                    <Link to='/'><button type="submit" className="btn btn-primary">Home</button></Link><br /><br />
                    <Link to='/register'><button type="submit" className="btn btn-primary">Create a account ?</button></Link>
                </form>
            </div>
        </div>


    </>
}

export default LoginPage;