import React from 'react';
import { Link } from 'react-router-dom';
import "./Sidebar.css";
const Sidebar = () => {
  return (
    <div className='admin-sidebar'>
        <h2>ADMIN PANEL</h2>

        <ul>
            <li><Link to = "/dashboard">Dashboard</Link></li>
            <li><Link to = "/manageblogs">Manage Blogs</Link></li>
            <li><Link to = "/manageusers">Manage Users</Link></li>
            <li><Link to = "/adminapproval">Pending Approvals</Link></li>
        </ul>
      
    </div >
  )
}

export default Sidebar;