import './App.css'
import './index.css'
import Login from './auth/Login'
import Home from './pages/Home'
import DoctorHome from './pages/DoctorHome'
import ClientHome from './pages/ClientHome'
import PatientRegister from './pages/PatientRegister'
import DoctorRegister from './pages/DoctorRegister'
import Navbar from './components/Navbar'
import Register from './auth/Register'
import FindDoctor from './pages/FindDoctor'
import DoctorProfile from './pages/DoctorProfile'
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <>
      <BrowserRouter>
     <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/doctor" element={<DoctorHome />} />
        <Route path="/client" element={<ClientHome />} />
        <Route path="/client/:id" element={<ClientHome />} />
        <Route path="/patient/register" element={<PatientRegister />} />
        <Route path="/doctor/register" element={<DoctorRegister />} />
        <Route path="/find-doctor" element={<FindDoctor />} />
        <Route path="/doctors/:id" element={<DoctorProfile />} />

      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
