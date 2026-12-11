# 🚀 SigmaGPT — Full-Stack Conversational AI Web Application

**SigmaGPT** is a production-ready, full-stack conversational AI web application built with the **MERN stack** (MongoDB, Express.js, React, Node.js). Designed to replicate a modern AI assistant experience, it supports secure user authentication, persistent multi-thread chat histories, formatted AI responses, and a responsive dark-mode interface tailored for both desktop and mobile devices.

🌐 **Live Demo:** [https://sigmagpt-project-5-1.onrender.com](https://sigmagpt-project-5-1.onrender.com)  
💻 **Repository:** [https://github.com/Priskil-Jones/SigmaGPT-Project-5](https://github.com/Priskil-Jones/SigmaGPT-Project-5)

---

## ✨ Key Features

- **User Authentication & Route Protection:** Complete signup and login flows secured with JSON Web Tokens (JWT) and protected client-side routes so user sessions and chat histories remain private.
- **Multi-Thread Chat Management:** Create new conversation threads, switch seamlessly between past discussions, and delete unwanted threads—with all messages persisted in MongoDB Atlas.
- **Interactive AI Chat Interface:** Real-time conversational experience featuring loading animations (`react-spinners`), toast notifications (`react-toastify`), and clean message formatting.
- **Responsive Mobile-First Drawer:** Custom dark-mode UI built from scratch with `@media` breakpoints, dynamic viewport sizing (`100dvh`), and a touch-friendly slide-over sidebar drawer for mobile screens.
- **Decoupled Cloud Deployment:** Separate production deployments for the React (Vite) frontend and Node/Express backend on Render, connected via environment variables and CORS configuration.

---

## 🛠️ Tech Stack

| Layer | Technologies Used |
| :--- | :--- |
| **Frontend** | React (Vite), React Router DOM, React Context API, Custom CSS (`@media` queries), Font Awesome, `uuid`, `react-spinners`, `react-toastify` |
| **Backend** | Node.js, Express.js, RESTful APIs, CORS, JSON Web Tokens (JWT) |
| **Database** | MongoDB Atlas (Mongoose ODM) |
| **Deployment** | Render (Static Site CDN for Frontend + Web Service for Backend) |

---

## 🔌 Core API Endpoints

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `POST` | `/auth/signup` | Register a new user account | No |
| `POST` | `/auth/login` | Authenticate user and return JWT token | No |
| `POST` | `/api/chat` | Send a prompt to the AI and save messages to a thread | Yes (`Authorization`) |
| `GET` | `/api/thread` | Fetch all saved conversation threads for the logged-in user | Yes (`Authorization`) |
| `GET` | `/api/thread/:threadId` | Retrieve full message history for a specific thread | Yes (`Authorization`) |
| `DELETE` | `/api/thread/:threadId` | Delete a conversation thread from the database | Yes (`Authorization`) |

---

## 👨‍💻 Author

**Priskil Robert Jones**  
- GitHub: [@Priskil-Jones](https://github.com/Priskil-Jones)
