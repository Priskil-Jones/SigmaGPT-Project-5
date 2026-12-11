import './App.css'
import Sidebar from "./Sidebar.jsx";
import ChatWindow from './ChatWindow.jsx';
import {MyContext}  from "./MyContext.jsx";
import { useState } from 'react';
import {v1 as uuidv1} from 'uuid';
import { Navigate, Route, Routes } from 'react-router-dom';
import LoginComp from "./pages/Login.jsx";
import SignupComp from "./pages/Signup.jsx";
import RefreshHandler from './RefreshHandler.jsx';

const PrivateRoute = ({element, isAuthenticated})=> {
    return isAuthenticated ? element : <Navigate to="/login"></Navigate>
}

function App() {
    const [prompt, setPrompt] = useState("");
    const [reply, setReply] = useState(null);
    const [currThreadId, setCurrThreadId] = useState(uuidv1());
    const [prevChats, setPrevChats] = useState([]);     //Stores all chats of current Thread
    const [newChat, setNewChat] = useState(true);
    const [allThreads, setAllThreads] = useState([]);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const providerValues = {             //passing values
        prompt, setPrompt,
        reply, setReply,
        currThreadId, setCurrThreadId,
        newChat, setNewChat,
        prevChats, setPrevChats,
        allThreads, setAllThreads,
        isSidebarOpen, setIsSidebarOpen
    };

    return (

            <MyContext.Provider value = {providerValues}>
                <RefreshHandler setIsAuthenticated={setIsAuthenticated}></RefreshHandler>
                <Routes>
                    <Route path="/" element={<Navigate to="/login"/>}></Route>
                    <Route path="/login" element={<LoginComp/>}></Route>
                    <Route path="/signup" element={<SignupComp/>}></Route>
                    <Route path="/home" element={
                        <PrivateRoute isAuthenticated={isAuthenticated} element={
                            <div className="app">
                                <Sidebar></Sidebar>
                                <ChatWindow></ChatWindow>
                            </div>
                        }></PrivateRoute>
                    }></Route>
                </Routes>
            </MyContext.Provider>
        );
}

export default App;