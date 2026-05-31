import  { useContext } from 'react'
import { Navigate } from 'react-router-dom';
import { BlogContext } from '../Context/BlogContext'

const ProtectedRoute = ({element, adminOnly}) => {
    const {currentUser} = useContext(BlogContext);
    
    if(!currentUser) return <Navigate to = "/login" />;
    if(adminOnly && currentUser.role !== "admin") return <Navigate to = "/"/>;
  return element;
};

export default ProtectedRoute;
