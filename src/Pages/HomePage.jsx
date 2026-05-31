import  { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import BlogCard from '../Components/BlogCard'; 
import "../Components/CSS/HomePage.css";

const Homepage = () => {
  const [blogs, setBlogs] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [allCategories, setAllCategories] = useState([]);
  
  const [currentPage , setCurrentPage] = useState(1);
  const blogsPerPage = 6;

  useEffect(() => {
    const storedBlogs = JSON.parse(localStorage.getItem('blogs')) || [];

    const updatedBlogs = storedBlogs.map(blog => ({
      ...blog,
      likes : blog.likes || 0,
    }));

    localStorage.setItem('blogs',JSON.stringify(updatedBlogs));

    const approvedBlogs = storedBlogs.filter(blog => blog.status === "approved");
    approvedBlogs.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    setBlogs(approvedBlogs);

    const categories = [...new Set(approvedBlogs.map(blog => blog.category))];
    setAllCategories(categories);
  }, []);

  useEffect (() => {
    setCurrentPage(1);
  } , [searchQuery,selectedCategory]);

  const filteredBlogs = blogs.filter(blog => {
    const matchesSearch =
      blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.content.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory ? blog.category === selectedCategory : true;
    return matchesSearch && matchesCategory;
  });

  const totalPages = Math.ceil(filteredBlogs.length / blogsPerPage);
  const startIndex = (currentPage-1)*blogsPerPage;
  const endIndex = startIndex + blogsPerPage;
  const currentBlogs = filteredBlogs.slice(startIndex,endIndex);

  const handleLike = (id) => {
    const storedBlogs = JSON.parse(localStorage.getItem('blogs')) || [];
  
    const updatedBlogs = storedBlogs.map(blog =>
      blog.id === id ? { ...blog, likes: (blog.likes || 0) + 1 } : blog
    );
  
    localStorage.setItem("blogs", JSON.stringify(updatedBlogs));
    setBlogs(updatedBlogs);
  };
  
  return (
    <div className="container">
      <div className="homepage">
        <h1>Latest Blogs</h1>

  <div className="filters-wrapper">
  <div className="filters-left">
    <input
      type="text"
      placeholder="Search by title or content..."
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
    />
  </div>

  <div className="filters-right">
    <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
      <option value="">All Categories</option>
      {allCategories.map((cat, i) => (
        <option key={i} value={cat}>{cat}</option>
      ))}
    </select>
  </div>
</div>


        {filteredBlogs.length === 0 ? (
          <p>No blogs found. <Link to="/addblog">Add your first blog</Link> ✍️</p>
        ) : (

          <>
          <div className="blog-list">
            {currentBlogs.map((blog) => (
              <BlogCard blog={blog} key={blog.id} onLike ={()=>handleLike(blog.id)}/>
            ))}
          </div>

          <div className="pagination-buttons">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
              >
                Prev
              </button>

              <span>
                Page {currentPage} of {totalPages}
              </span>

              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
              >
                Next
              </button>
          </div>

          </>
        )}
      </div>
    </div>
  );
};

export default Homepage;
