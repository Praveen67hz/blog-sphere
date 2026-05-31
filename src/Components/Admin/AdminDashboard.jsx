import React, { useEffect,useState } from 'react'
import Sidebar from './Sidebar';
import "./AdminDashboard.css";
const AdminDashboard = () => {

  const [totalblogs , setTotalBlogs ] = useState(0);
  const [totalusers, setTotalUsers]  = useState("");  

   useEffect(()=>{
    
    const blogs = JSON.parse(localStorage.getItem("blogs")) || [];
    const users = JSON.parse(localStorage.getItem("blogUsers")) || []; 
    const approvedblogs = blogs.filter(blog => blog.status === "approved");
    setTotalBlogs(approvedblogs.length);
    setTotalUsers(users.length);

  },[]); 

  
  return (
    <div className='admin-dashboard'>
        <Sidebar/>
      <h2 className='dashboard-title'>DASHBOARD</h2>
      
      <div className='summary-cards'>
      <div className='card'>
        <h3>Total Blogs</h3>
        <p>{totalblogs}</p>
      </div>
      
      
      <div className='card'>
        <h3>Total Users</h3>
        <p>{totalusers}</p>
      </div>
      </div>

    </div>
  )
}

export default AdminDashboard
