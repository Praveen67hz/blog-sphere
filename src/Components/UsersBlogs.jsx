import  { useContext } from 'react';
import { BlogContext } from '../Context/BlogContext';
import "../Components/CSS/UserBlogs.css";

const UsersBlogs = () => {
  const { currentUser } = useContext(BlogContext);
  const blogs = JSON.parse(localStorage.getItem("blogs")) || [];

  const myBlogs = blogs.filter(blog => blog.email === currentUser?.email);

  return (
    <div className="user-blogs-container">
        <div className='abc'>
      <h2 className="user-blogs-heading">Blogs</h2>

      {myBlogs.length === 0 ? (
        <p className="no-blogs-message">You haven't added any blogs yet.</p>
      ) : (
        myBlogs.map(blog => (
          <div key={blog.id} className="user-blog-card">
            <h3 className="blog-card-title">Title: {blog.title}</h3>

            <div className="blog-card-content">
              <h4 className="blog-card-subtitle">Content:</h4>
              <p>{blog.content}</p>
            </div>

            <div className="blog-card-meta">
              <p><strong>Author:</strong> {blog.email}</p>
              <p><strong>Status:</strong> {blog.status}</p>
              <p><strong>Created At:</strong> {new Date(blog.createdAt).toLocaleString()}</p>
            </div>
          </div>
        ))
      )}
      </div>
    </div>
  );
};

export default UsersBlogs;
