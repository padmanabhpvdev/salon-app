import { useEffect, useState } from "react";
import { BrowserRouter as Router,Route, Routes, NavLink } from "react-router-dom";
import './App.css'
import MainPage from './MainPage'
import LoginSignup from "./user";
import DashBoardMain from "./dashboard/dashboard";

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
      const handleScroll = () =>{
          setIsScrolled(window.scrollY > 50);
      };
      window.addEventListener("scroll",handleScroll);
      return()=> window.removeEventListener("scroll",handleScroll);
  },[]);
  return (
    <Router>
      <nav className={`navbar ${ isScrolled ? "scrolled":""}`}>
        <div className="navbar-container">
            <div className="navbar-logo">
                <span>MySalon</span>
            </div>
            <ul className="navbar-menu">
                <li><NavLink to="/">Home</NavLink></li>
                <li><a href="/#about">About</a></li>
                <li><a href="/#services">Services</a></li>
                <li><a href="/#contact">Contact</a></li>
            </ul>
            <div className="navbar-actions">
                <NavLink to="/user">Book Now</NavLink>
            </div>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<MainPage/>}></Route>
        <Route path="/user" element={<LoginSignup/>}></Route>
        <Route path="/dashboard" element={<DashBoardMain/>}></Route>
      </Routes>
    </Router>
  )
}

export default App
