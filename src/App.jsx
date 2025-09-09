import { Navbar } from './components/Navbar.jsx'
import {NavbarAdmin} from './components/Navbar.jsx'
import './styles/app.css'
import { Routes, Route, Navigate } from 'react-router-dom'
import Admin from './pages/Admin.jsx'
import Home from './pages/home.jsx'
import Logged from './pages/Logged.jsx'
export let adminLogged = true;


function AdminLog() {
  if (!adminLogged) {
    return <Home />;
  } else {
    return <Navigate to="/logged" />;
  }
}

function AdminNav() {
  if (!adminLogged) {
    return <Navbar />;
  } else {
    return <NavbarAdmin />;
  }
}


function App() {
  return (
    <div className="main-content">
      
      <AdminNav/>
      <Routes>
        <Route path="/" element={<AdminLog />} />
        <Route path="/logged" element={<Logged />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </div>
  )
}

export default App
