import React, { useEffect,useState } from 'react'
import "../Components/CSS/AdminApproval.css";
import { toast } from 'react-toastify';
import Sidebar from './Admin/Sidebar';


const AdminApproval = () => {

    const[pendingBlogs,setPendingBlogs] = useState([]);

    useEffect(()=>{
        const blogs = JSON.parse(localStorage.getItem("blogs")) || [];
        const pending = blogs.filter(blog=>blog.status === "pending");
        setPendingBlogs(pending);
    } , []);

    const handleDecision = (blogId,decision) =>{
        const blogs = JSON.parse(localStorage.getItem("blogs")) || [];

        let updatedBlogs;

        if(decision === "rejected")
        {
          updatedBlogs = blogs.filter(blog=> blog.id !== blogId.toString());
        }
        else{

        updatedBlogs = blogs.map(blog=>{
            if(blog.id === blogId.toString())
            {
                return {...blog, status :decision};
            }
            return blog;
        });
      }

        localStorage.setItem("blogs",JSON.stringify(updatedBlogs));
        setPendingBlogs(updatedBlogs.filter(blog => blog.status ==="pending"));

        toast(`Blog ${decision === 'approved' ? 'approved' : "rejected"}successfully`);

    };

  return (
    <div className='admin'>
      <Sidebar/>
    <div className="admin-approval-container">
    <h2 className="approval-header">Pending Blog Approvals</h2>
    {pendingBlogs.map((blog) => (
      <div key={blog.id} className="blog-card">
        <h3 className="blog-title">{blog.title}</h3>
        <div>Content: {blog.content}</div>
        <div className="blog-meta">Author: {blog.author}</div>
        <div className="blog-meta">Created on: {blog.createdAt}</div>
        <div className="action-buttons">
          <button className="approve-btn" onClick={() => handleDecision(blog.id, 'approved')}>Approve</button>
          <button className="reject-btn" onClick={() => handleDecision(blog.id, 'rejected')}>Reject</button>
        </div>
      </div>
    ))}
  </div>
  </div>
  

  );
};

export default AdminApproval;
