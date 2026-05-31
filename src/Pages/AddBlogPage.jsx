import  { useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../Components/CSS/AddBlogPage.css'; 
import { BlogContext } from '../Context/BlogContext';
import { toast } from 'react-toastify';

const AddBlog = () => {
  const [blog, setBlog] = useState({
    title: '',
    content: '',
    category: '',
    tags: '',
    image:'',
  });


  const {currentUser} = useContext(BlogContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!currentUser) {
      toast.error("Please login first");
      navigate('/login');
    }
  }, [currentUser, navigate]);

  const handleChange = (e) => {
    setBlog({ ...blog, [e.target.name]: e.target.value });
  };

  const  handleImageUpload = (e) =>{
        const file = e.target.files[0];
        if(file)
        {
          const reader = new FileReader();
          reader.onloadend = () => {
            setBlog((prev) => ({...prev , image : reader.result}))
          };
           reader.readAsDataURL(file);
        }
  };

  const handleSubmit = (e) => {
    e.preventDefault();


    if (!currentUser) {
      toast.error("Session expired. Please login again.");
      navigate('/login');
      return;
    }

    const existingBlogs = JSON.parse(localStorage.getItem('blogs')) || [];

    const newBlog = {
      id: Date.now().toString(),
      title: blog.title,
      content: blog.content,
      category: blog.category,
      tags: blog.tags.split(',').map(tag => tag.trim()), 
      image: blog.image || 'default-image-url.jpg',
      createdAt: new Date().toLocaleString(),
      author: currentUser.name,
      email : currentUser.email,
      role : currentUser.role,
      status : currentUser.role === "admin"? "approved" : "pending"
    };
    
    const updatedBlogs = [...existingBlogs, newBlog];
    localStorage.setItem('blogs', JSON.stringify(updatedBlogs));

    if(newBlog.status === "pending")
    {
       toast("Your blog has been submitted and is pending admin approval.");
    }
    else{
      toast("Your blog has been posted!");
    }

    navigate('/');
  };
   
  return (
    <div className='add-container'>
      <div className="add-blog">
        <h2>Add a New Blog</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="title"
            placeholder="Blog Title"
            value={blog.title}
            onChange={handleChange}
            required
          />
          <textarea
            name="content"
            placeholder="Blog Content"
            rows="6"
            value={blog.content}
            onChange={handleChange}
            required
          />

          <select name = "category" value = {blog.category} onChange={handleChange} required >
             <option value = "">Select Category</option>
             <option value = "Tech">Tech</option>
             <option value = "Health">Health</option>
             <option value = "Travel">Travel</option>
             <option value = "Gaming">Gaming</option>
          </select>

          <input
            type = "text"
            name = 'tags'
            placeholder='Enter tags (comma seperated)'
            value = {blog.tags}
            onChange={handleChange}
          />

          <input 
             type="file"
             accept='image/*'
             onChange={(e)=>handleImageUpload(e)} 
          />

          <button type="submit">Post Blog</button>
        </form>
      </div>
    </div>
  );
};

export default AddBlog;
