import React from 'react';
import { Link } from 'react-router-dom';

const BlogCard = ({blog,onLike}) => {
  return (
    <div className='blog-card' key = {blog.id}>
    <h2>{blog.title}</h2>
    <p className="blog-meta">
      <span>{blog.createdAt}</span> • <span>{blog.author}</span>
    </p>
    <p className="blog-content">
      {blog.content.length >150 
      ? blog.content.slice(0,150) + "..."
       : blog.content}
    </p>
     
     {blog.category && <p><strong>Category:</strong>{blog.category}</p>}

     {blog.tags && (
       blog.tags.map((tag,index) => (
        <span key ={index} className='tag'>#{tag}</span>
       ))
     )}

    <div className="blog-actions">
    <Link to={`/blog/${blog.id}`} className="read-more-btn" >
    Read More →
    </Link>

    <button onClick={onLike} className='like-button'>
    ❤️ {blog.likes || 0}
    </button>
  </div>
  </div>
  );
};

export default BlogCard
