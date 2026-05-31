import  { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import '../Components/CSS/Signup.css';
import { BlogContext } from '../Context/BlogContext';

const Signup = () => {
  const {Signup} = useContext(BlogContext);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const navigate = useNavigate();

  const handleSignup = () => {
      const  success = Signup(name,email,password,isAdmin);
      if(success)
      {
        navigate('/login');
      }
  };

  return (
    <div className="signup-container">
      <div className="signup-box">
        <h1>Sign Up</h1>
        <div className="signup-fields">
          <input type="text" placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)} />
          <input type="text" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <div className="admin-checkbox">
          <input type="checkbox" id="admin" onChange={(e) => setIsAdmin(e.target.checked)} />
          <label htmlFor="admin">Register as Admin</label>
        </div>
        <button onClick={handleSignup}>Sign Up</button>
        <p className="signup-text">
          Already have an account? <Link to = "/login">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup
