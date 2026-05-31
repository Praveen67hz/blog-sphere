import React, { useState, useEffect, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BlogContext } from '../../Context/BlogContext';
import "./ManageBlogs.css";
import Sidebar from './Sidebar';

const ManageBlogs = () => {
  const { currentUser } = useContext(BlogContext);
  const [blogs, setBlogs] = useState(JSON.parse(localStorage.getItem("blogs")) || []);
  const navigate = useNavigate();

  useEffect(() => {
    setBlogs(JSON.parse(localStorage.getItem("blogs")) || []);
  }, []);

  const handleEdit = (blogId) => {
    navigate(`/blog/${blogId}`);
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this blog?");
    if (confirmDelete) {
      const updatedBlogs = blogs.filter((blog) => blog.id !== id);
      localStorage.setItem("blogs", JSON.stringify(updatedBlogs));
      setBlogs(updatedBlogs);
    }
  };

  const handleStatusChange = (id, status) => {
    const updatedBlogs = blogs.map((blog) => {
      if (blog.id === id) {
        return { ...blog, status };
      }
      return blog;
    });
    localStorage.setItem("blogs", JSON.stringify(updatedBlogs));
    setBlogs(updatedBlogs);
  };

  const handleRevertStatus = (id) =>{
     const updatedBlogs = blogs.map((blog)=>{
        if(blog.id === id && blog.status === "approved")
        {
          return {...blog, status : "pending"}
        }
        return blog;
     });
     localStorage.setItem("blogs" , JSON.stringify(updatedBlogs));
     setBlogs(updatedBlogs);
  };

  return (
    <div className="manage-blogs">
      <Sidebar/>
      <h2 className="manage-blogs__title">Manage Blogs</h2>
      {blogs.length === 0 ? (
        <p className="manage-blogs__empty">No blogs available.</p>
      ) : (
        <div className="manage-blogs__list">
          {blogs.map((blog) => (
            <div key={blog.id} className="blog-card">
              <h3 className="blog-card__title">{blog.title}</h3>
              <p className="blog-card__meta">By {blog.author} | Status: {blog.status}</p>
              <p className="blog-card__meta">Created on: {blog.createdAt}</p>
              <div className="blog-card__actions">
                <button className="blog-card__button blog-card__edit" onClick={() => handleEdit(blog.id)}>
                  ✏️ Edit
                </button>
                <button className="blog-card__button blog-card__delete" onClick={() => handleDelete(blog.id)}>
                  🗑 Delete
                </button>
                {currentUser.role === 'admin' && blog.status !== 'approved' && (
                  <>
                    <button className="blog-card__button blog-card__approve" onClick={() => handleStatusChange(blog.id, 'approved')}>
                      Approve
                    </button>
                    <button className="blog-card__button blog-card__reject" onClick={() => handleStatusChange(blog.id, 'rejected')}>
                      Reject
                    </button>
                  </>
                )}

                {currentUser.role === 'admin' && blog.author !== 'Admin' && blog.status === 'approved' && (
                    <button className="blog-card__button blog-card__revert" onClick={() => handleRevertStatus(blog.id)}>
                      Revert
                    </button>
                )}
                
              </div>
            </div>
          ))}
        </div>
      )}
      <div className="manage-blogs__back-link">
        <Link to="/dashboard" className="manage-blogs__link">← Back to Admin Dashboard</Link>
      </div>
    </div>
  );
};

export default ManageBlogs;
