import { Link, useNavigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "./Form.css";
import { useState } from "react";
import { handleError, handleSuccess } from "../utils";

function Signup() {

    const navigate = useNavigate();

    const [signupInfo, setSignupInfo] = useState({
        name: "",
        email: "",
        password: "",
    });

    const handleChange = (e)=> {
        const {name, value} = e.target;
        console.log(name, value);
        const copySignupInfo = {...signupInfo};
        copySignupInfo[name] = value;
        setSignupInfo(copySignupInfo);
    }

    const handleSignup = async (e)=> {
        e.preventDefault();

        const {name, email, password} = signupInfo;
        
        if (!name || !email || !password) {
            return handleError("Name, email and password are required");
        }
        try {
            const url = `${import.meta.env.VITE_API_URL || "http://localhost:8080"}/auth/signup`;
            const response = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(signupInfo)
            });
            const result = await response.json();
            const {success, message, error} = result;

            if (success) {
                handleSuccess(message);
                setTimeout(() => {
                    navigate("/login")
                }, 1000);
            } else if (error) {
                handleError(error?.details[0].message);
            } else if (!success) {
                handleError(message);
            }
            console.log(result);
        } catch (err) {
            handleError(err);
        }
    }

    return (
    <div className="big-container">

        <div className="brand-header">
            <i className="fa-solid fa-robot"></i>
            <span>SigmaGPT</span>
        </div>

        <div className="signup-form">
    
            <h1>Create your account</h1>
            <p className="auth-subtitle">Start chatting with SigmaGPT</p>
            <form onSubmit={handleSignup}>
                <div>
                    <label htmlFor="name">Name</label>
                    <input onChange={handleChange} value={signupInfo.name} type="text" name="name" placeholder="Enter your name..." autoFocus></input>
                </div>

                <div>
                    <label htmlFor="email">Email</label>
                    <input onChange={handleChange} value={signupInfo.email} type="email" name="email" placeholder="Enter your email..." ></input>
                </div>

                <div>
                    <label htmlFor="password">Password</label>
                    <input onChange={handleChange} value={signupInfo.password} type="password" name="password" placeholder="Enter your password..."></input>
                </div>
                <button type="submit">Sign up</button>

                <span className="span-class">Already have an account? <Link to="/login">Login</Link></span>

            </form>

            <ToastContainer></ToastContainer>
        </div>

    </div>
    )
}

export default Signup;