import { Link, useNavigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "./Form.css";
import { useState } from "react";
import { handleError, handleSuccess } from "../utils";

function Login() {

    const navigate = useNavigate();

    const [loginInfo, setLoginInfo] = useState({
        email: "",
        password: "",
    });

    const handleChange = (e)=> {
        const {name, value} = e.target;
        console.log(name, value);
        const copyLoginInfo = {...loginInfo};
        copyLoginInfo[name] = value;
        setLoginInfo(copyLoginInfo);
    }

    const handleLogin = async (e)=> {
        e.preventDefault();

        const {email, password} = loginInfo;
        
        if (!email || !password) {
            return handleError("Email and password are required");
        }
        try {
            const url = `${import.meta.env.VITE_API_URL || "http://localhost:8080"}/auth/login`;
            const response = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(loginInfo)
            });
            const result = await response.json();
            const {success, message, error, jwtToken, name} = result;

            if (success) {
                handleSuccess(message);
                localStorage.setItem("token", jwtToken);
                localStorage.setItem("loggedInUser", name);
                setTimeout(() => {
                    navigate("/home")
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

            <h1>Welcome back</h1>
            <p className="auth-subtitle">Log in to continue your conversations</p>
            <form onSubmit={handleLogin}>
                <div>
                    <label htmlFor="email">Email</label>
                    <input onChange={handleChange} value={loginInfo.email} type="email" name="email" placeholder="Enter your email..." ></input>
                </div>

                <div>
                    <label htmlFor="password">Password</label>
                    <input onChange={handleChange} value={loginInfo.password} type="password" name="password" placeholder="Enter your password..."></input>
                </div>
                <button type="submit">Login</button>

                <span className="span-class">Don't have an account? <Link to="/signup">Signup</Link></span>

            </form>

            <ToastContainer></ToastContainer>
        </div>

    </div>
    )
}

export default Login;