import  { useContext, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import '../Components/CSS/BlogDetails.css';
import { BlogContext } from '../Context/BlogContext';

const BlogDetails = () => {
  const { id } = useParams();
  const {currentUser}  = useContext(BlogContext);
  const navigate = useNavigate();

  const [blogs, setBlogs] = useState(JSON.parse(localStorage.getItem("blogs")) || []);
  const blog = blogs.find((b) => b.id === id);

  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(blog?.title || '');
  const [editedContent, setEditedContent] = useState(blog?.content || '');
  const [comments , setComments] = useState(blog?.comments || []);
  const [newComment , setNewComment] = useState('');

  if (!blog) {
    return (
      <div className='blog-detail'>
        <h2>Blog Not Found</h2>
        <Link to="/">Back to Home</Link>
      </div>
    );
  } 

  const handleEditClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsEditing(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const updatedBlogs = blogs.map((b) =>
      b.id === blog.id ? { ...b, title: editedTitle, content: editedContent } : b
    );
    localStorage.setItem("blogs", JSON.stringify(updatedBlogs));
    setBlogs(updatedBlogs);
    setIsEditing(false);
  };

  const handleCancel = (e) => {
    e.preventDefault();
    setIsEditing(false);
    setEditedTitle(blog.title);
    setEditedContent(blog.content);
  };

  const handleDelete = (e) => {
    e.preventDefault();
    const confirmDelete = window.confirm("Are you sure you want to delete this blog?");
    if (confirmDelete) {
      const updatedBlogs = blogs.filter((b) => b.id !== blog.id);
      localStorage.setItem("blogs", JSON.stringify(updatedBlogs));
      navigate('/');
    }
  };  

  const handleAddComment = (e) => {
    e.preventDefault();
    if(newComment.trim() === '') return;

    const updatedComments = [...comments , {text : newComment ,author:currentUser?.name || "Anonymous" , date:new Date().toLocaleString()}];
    setComments(updatedComments);

    const updatedBlogs = blogs.map((b) =>
      b.id === blog.id? {...b,comments: updatedComments } : b 
    );

    localStorage.setItem("blogs",JSON.stringify(updatedBlogs));
    setNewComment("");
  };

  return (
    <div className='blog-container'>
      <div className="blog-detail">
        {isEditing ? (
          <form onSubmit={handleSave}>
            <input
              type="text"
              value={editedTitle}
              onChange={(e) => setEditedTitle(e.target.value)}
              className="edit-input"
              autoFocus
            />

            <textarea
              value={editedContent}
              onChange={(e) => setEditedContent(e.target.value)}
              className="edit-textarea"
              rows={10}
            ></textarea>

            <div className="button-group">
              <button type="submit" className="action-btn save-btn">💾 Save</button>
              <button 
                type="button" 
                onClick={handleCancel} 
                className="action-btn cancel-btn"
              >
                ✖ Cancel
              </button>
            </div>
          </form>
        ) : (
          <>
            <h1>{blog.title}</h1>
            {blog.image && (
              <div className="blog-image">
              <img src={blog.image} alt="Blog" className="responsive-image" />
             </div>
            )}

            <p className="blog-meta">{blog.createdAt} • {blog.author}</p>

            <div className="blog-content">
              <p>{blog.content}</p>
            </div>
            
            { currentUser && currentUser.role === "admin" &&  (

            <div className="button-group">
              <button 
                onClick={handleEditClick} 
                className="action-btn edit-btn"
              >
                ✏️ Edit
              </button>
              <button 
                onClick={handleDelete} 
                className="action-btn delete-btn"
              >
                🗑 Delete
              </button>
            </div>
        )}
        </>
        )}

        <div className="comments-section">
            <h3>Comments</h3>
            {comments.length === 0 ?(
              <p>No comments yet.be the first to comment!</p>
            ):(
              comments.map((comment,index) =>(
                  <div key = {index} className="comment">
                    <p><strong>{comment.author}</strong> <em>{comment.date}</em></p>
                    <p>{comment.text}</p>
                  </div>
              ))
            )}
             <form onSubmit = {handleAddComment} className='comment-form'>
              <textarea 
                 value = {newComment}
                 onChange={(e) => setNewComment(e.target.value)}
                 placeholder='Write a comment...'
                 rows = {4}
                 />
                <button type = "submit" className='action-btn add-comment-btn'>Add</button>
             </form>
        </div>

        <div className="back-link-container">
          <Link to="/" className="back-link">← Back to Home</Link>
        </div>
      </div>
    </div>
  );
};

export default BlogDetails;