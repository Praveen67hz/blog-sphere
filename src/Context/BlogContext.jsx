import { createContext, useState, } from 'react';
import { toast } from 'react-toastify';

export const BlogContext = createContext(null);

const BlogContextProvider = (props) =>{

  const  [currentUser , setCurrentUser] = useState(()=>{
      return JSON.parse(localStorage.getItem("currentUser")) || null;
  });

  const Signup = (name , email , password , isAdmin = false) =>{
      const users = JSON.parse(localStorage.getItem("blogUsers")) || [];
      const existingUser = users.find((u)=> u.email === email);
      if(existingUser)
      {
        toast("User Already Exists!");
        return  false;
      }

      const newUser = {
           name,
           email, 
           password,
           role : isAdmin ? "admin" : "user",
           status : isAdmin ? "approved" : "pending"
      };

      users.push(newUser);
      localStorage.setItem("blogUsers",JSON.stringify(users));
      setCurrentUser(newUser);
      localStorage.setItem("currentUser" ,JSON.stringify(newUser));
      toast("Signup Successfull! Please log in");
      return true;
  };

   const AdminSignup = (name,email,password) =>{
          return Signup(name,email,password,true);
   };
   
  const Login =(email,password)=>{
       const users = JSON.parse(localStorage.getItem("blogUsers")) || [];
       const existingUser = users.find((u)=> u.email === email && u.password === password);
      
       if (existingUser) {
        setCurrentUser(existingUser);
        localStorage.setItem("currentUser", JSON.stringify(existingUser));
        toast.success(`Welcome back, ${existingUser.name}!`);
        return true;
      }
      toast.error("Invalid credentials");
      return false;
  };


  const Logout = () =>{
      localStorage.removeItem("currentUser");
      setCurrentUser(null);
      toast("Logged Out Successfully!");
  };
    const contextvalue = {currentUser,Signup, AdminSignup, Login,Logout};

  return (
     <BlogContext.Provider  value ={contextvalue} >
      {props.children}
     </BlogContext.Provider>
  );

};
export default BlogContextProvider;
