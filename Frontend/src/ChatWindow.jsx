import Chat from "./Chat.jsx";
import "./ChatWindow.css";
import { MyContext } from "./MyContext.jsx";
import { useContext, useState, useEffect } from "react";
import { PacmanLoader } from "react-spinners";
import { useNavigate } from "react-router-dom";
import { handleSuccess } from "./utils.js";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { v1 as uuidv1 } from "uuid";

function ChatWindow() {

    const {prompt, setPrompt, reply, setReply, currThreadId, setCurrThreadId, prevChats, setPrevChats, setNewChat, setAllThreads, setIsSidebarOpen} = useContext(MyContext);
    const [loading, setLoading] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [loggedInUser, setLoggedInUser] = useState("");
    const navigate = useNavigate();

    useEffect(()=> {
        setLoggedInUser(localStorage.getItem("loggedInUser"));
    }, []);

    const handleLogout = (e)=> {
        localStorage.removeItem("token");
        localStorage.removeItem("loggedInUser");

        setPrevChats([]);
        setAllThreads([]);
        setReply(null);
        setPrompt("");
        setNewChat(true);
        setCurrThreadId(uuidv1());

        handleSuccess("User logged out");
        setTimeout(()=> {
            navigate("/login");
        }, 1000)
    }

    const handleProfileClick = ()=> {
        setIsOpen(!isOpen);
    }

    const getReply = async() => {
        setLoading(true);
        setNewChat(false);
        console.log("message: ", prompt, "threadId: ", currThreadId);
        const options = {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": localStorage.getItem("token")
            },
            body: JSON.stringify({
                message: prompt,
                threadId: currThreadId
            }),
        };

        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:8080"}/api/chat`, options);
            const res = await response.json();
            console.log(res);
            setReply(res.reply);
        } catch(err) {
            console.log(err);
        }
        setLoading(false);
    };

    //Append new chat to prevChats
    useEffect(()=> {
        if (prompt && reply) {
            setPrevChats(prevChats => (
                [
                    ...prevChats, 
                    { role: 'user', content: prompt}, 
                    { role: 'assistant', content: reply },
                ]
            ))
        }
        setPrompt("");
    }, [reply]);

    return (
        <div className="chatWindow">

            <div className="navbar">
                <span style={{ display: "flex", alignItems: "center" }}>
                    <button className="mobile-menu-btn" onClick={() => setIsSidebarOpen((prev) => !prev)} aria-label="Toggle Menu">
                        <i className="fa-solid fa-bars"></i>
                    </button>
                    SigmaGPT &nbsp; <i className="fa-solid fa-chevron-down"></i>
                </span>
                <div className="user-name">Welcome, {loggedInUser}</div>
                    <div className="userIconDiv" onClick={handleProfileClick}>
                    <span className="userIcon"> <i className="fa-solid fa-user"></i> </span>
                </div>
            </div>

            {
                isOpen && 
                <div className="dropDown">
                    <div className="dropDownItem"> <i className="fa-solid fa-gear"></i> Settings</div>
                    <div className="dropDownItem"> <i className="fa-solid fa-circle-up"></i> Upgrade Plan</div>
                    <div className="dropDownItem" onClick={handleLogout}> <i className="fa-solid fa-right-from-bracket"></i>Log out</div>
                </div>
            }

            <Chat></Chat>

            <PacmanLoader color="#fff" loading={loading}></PacmanLoader>

            <div className="chatInput">
                <div className="userInputBox">
                    <input placeholder="Ask anything" value={prompt} 
                    onChange={(e)=> setPrompt(e.target.value)}
                    onKeyDown={(e)=> e.key === 'Enter' ? getReply(): ''}
                    >
                    </input>
                    <div id="submitButton" onClick={getReply}> <i className="fa-solid fa-paper-plane"></i> </div>
                </div>
                
                <p className="info">
                    SigmaGPT can make mistakes. Check important info. See cookie preferences.
                </p>
            </div>

            <ToastContainer></ToastContainer>
        </div>
    )
}

export default ChatWindow;