import './App.css';
import Login from './Components/Login';
import Signup from './Components/Signup';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Navbar from './Components/Navbar';
import HomePage from './Pages/HomePage';
import AddBlogPage from './Pages/AddBlogPage';
import BlogDetails from './Pages/BlogDetails';
import { ToastContainer } from 'react-toastify';
import BlogContextProvider from './Context/BlogContext';
import AdminApproval from './Components/AdminApproval';
import ProtectedRoute from './Components/ProtectedRoute';
import UsersBlogs from './Components/UsersBlogs';
import AdminDashboard from './Components/Admin/AdminDashboard';
import ManageBlogs from './Components/Admin/ManageBlogs';
import ManageUsers from './Components/Admin/ManageUsers';
function App() {
  return (
    <div>
      <BlogContextProvider>
      <BrowserRouter>
      <Navbar/>
      <Routes>
         <Route path ='/' element ={<HomePage/>}/>
         <Route path = "/addblog" element ={<AddBlogPage/>}/>
         <Route path ='/blog/:id' element={<BlogDetails/>}/>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/login' element ={<Login/>}/>
        <Route path='/userblog' element={<ProtectedRoute element={<UsersBlogs/>} />} />
        <Route path='/adminapproval' element={<ProtectedRoute element={<AdminApproval/>} adminOnly={true} />} />
        <Route path='/dashboard' element={<ProtectedRoute element={<AdminDashboard/>} adminOnly={true} />} />
        <Route path='/manageblogs' element={<ProtectedRoute element={<ManageBlogs/>} adminOnly={true} />} />
        <Route path='/manageusers' element={<ProtectedRoute element={<ManageUsers/>} adminOnly={true} />} />
      </Routes>

      <ToastContainer 
          position="top-right"
          autoClose={3000} 
          hideProgressBar={false}
          newestOnTop={true}
          closeOnClick
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="dark"
          style={{ marginTop: "90px" }} 
        />
        
      </BrowserRouter>
      </BlogContextProvider>
    </div>
  );
}

export default App;
