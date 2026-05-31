import React, { useContext,useRef,useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react';
import "./CSS/Navbar.css";
import { BlogContext } from '../Context/BlogContext';
const Navbar = () => {
    const {currentUser ,Logout} = useContext(BlogContext);
    const  [menu,setMenu] = useState("home");
    const [dropdownOpen , setDropDownOpen] = useState(false);
    const navigate = useNavigate();
    const dropdownRef = useRef(null);

    const isAdmin = currentUser && currentUser.role === "admin";
 
    const handlelogout = () =>{
      Logout();
      setDropDownOpen(false);
      navigate('/');
    };

    useEffect(() => {
      const handleClickOutside = (event) => {
          if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
              setDropDownOpen(false);
          }
      };
      document.addEventListener("click", handleClickOutside);
      return () => {
          document.removeEventListener("click", handleClickOutside);
      };
  }, []);


  return (
       <div className='navbar'>
        <h2>BlogNest</h2>
      <div className='nav-right'>
      <ul className='nav-menu'>
        <li onClick={()=> setMenu("Home")}>
        <Link to ='/'>Home</Link> {menu === "Home"}
        </li>

        <li onClick={()=>setMenu("Add Blog")}>
        <Link to ="/addblog">Add Blog</Link> {menu === "Add Blog"}
        </li>

        {currentUser && ( 
        <li onClick={()=>setMenu("User Blog")}>
        <Link to ="/userblog">My Blog</Link> {menu === "User Blog"}
        </li>
        )}

        {isAdmin &&(
            <li onClick={()=>setMenu("Dashboard")}>
            <Link to ="/dashboard">Dashboard</Link> {menu === "Dashboard"}
            </li>
        )}

      </ul>

      <div className="dropdown" ref={dropdownRef}>
  <button className="dropbtn" onClick={() => setDropDownOpen(!dropdownOpen)}>
  {currentUser ? `${currentUser.name} ▼` : "Account ▼"}
 </button>

    {dropdownOpen && (
      <div className='dropdown-menu'>
        {currentUser ?(
            <>
              <button onClick ={handlelogout} className='dropdown-item logout-btn'>Logout</button>
            </>
        ):(
          <>
          <Link to="/login" className="dropdown-item">Login</Link>
          <Link to="/signup" className="dropdown-item">SignUp</Link>
          </>
        )}
      </div>
    )}
    </div>
  </div>
</div>
  )
}

export default Navbar
  