import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import 'bulma';
import { BrowserRouter as Router } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
createRoot(document.getElementById('root')).render(
    <Router>
        <App />
        <ToastContainer position="top-center" autoClose={5000}/>
    </Router>
)
