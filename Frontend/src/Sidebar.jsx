import "./Sidebar.css";
import { MyContext } from "./MyContext.jsx";
import { useContext, useEffect } from "react";
import {v1 as uuidv1} from "uuid";
import blacklogo from "./assets/blacklogo.png";

function Sidebar() {

    const {allThreads, setAllThreads, currThreadId, setNewChat, setPrompt, setReply, setCurrThreadId, setPrevChats, isSidebarOpen, setIsSidebarOpen} = useContext(MyContext);

    const getAllThreads = async()=> {
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:8080"}/api/thread`, {
                headers: {
                    "Authorization": localStorage.getItem("token")
                }
            });
            const res = await response.json();
            const filteredData = res.map(thread => ({threadId: thread.threadId, title: thread.title}));
            // console.log(filteredData);
            setAllThreads(filteredData);
            // console.log(res);
        } catch(err) {
            console.log(err);
        }
    };

    useEffect(()=> {
        getAllThreads();
    }, [currThreadId]);

    const createNewChat = async()=> {
        setNewChat(true);
        setPrompt("");
        setReply(null);
        setCurrThreadId(uuidv1());
        setPrevChats([]);
        setIsSidebarOpen(false);
    }

    const changeThread = async(newThreadId)=> {
        setCurrThreadId(newThreadId);
        setIsSidebarOpen(false);

        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:8080"}/api/thread/${newThreadId}`, {
                headers: {
                    "Authorization": localStorage.getItem("token")
                }
            });
            const res = await response.json();
            console.log(res);
            setPrevChats(res);
            setNewChat(false);
            setReply(null);
        } catch(err) {
            console.log(err);
        }
    };

    const deleteThread = async (deleteThreadID)=> {
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:8080"}/api/thread/${deleteThreadID}`, {
                method: "DELETE",
                headers: {
                    "Authorization": localStorage.getItem("token")
                } 
            });
            const res = await response.json();
            console.log(res);

            //Updated Threads re-render:
            setAllThreads(prev => prev.filter(thread => thread.threadId !== deleteThreadID));

            if (deleteThreadID === currThreadId) {
                createNewChat();
            }

        } catch(err) {
            console.log(err);
        }
    }

    return (
        <>
            {isSidebarOpen && (
                <div className="sidebar-overlay" onClick={() => setIsSidebarOpen(false)}/>
            )}

            <section className={`sidebar ${isSidebarOpen ? "open" : ""}`}>

                {/* New Chat Button */}
                <button onClick={createNewChat}>
                    <img src={blacklogo} alt="gpt logo" className="logo"></img>
                    <span><i className="fa-solid fa-pen-to-square"></i></span>
                </button>

                {/* History */}
                <ul className="history">
                    {
                        allThreads?.map((thread, idx)=> (
                            <li key={idx} 
                                onClick={()=> changeThread(thread.threadId)}
                                className={thread.threadId === currThreadId ? "highlighted" : " "}
                            >
                                {thread.title}
                                <i className="fa-solid fa-trash"
                                    onClick={(e)=> { 
                                        e.stopPropagation();  //Stop event bubbling
                                        deleteThread(thread.threadId);
                                    }}>
                                </i>
                            </li>
                        ))
                    }
                </ul>

                {/* Sign */}
                <div className="sign">
                    <p>By Priskil &hearts;</p>
                </div>

            </section>
        </>
    )
}

export default Sidebar;