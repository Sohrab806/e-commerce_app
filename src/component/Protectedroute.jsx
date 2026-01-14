
import { useNavigate } from "react-router-dom"
import { useEffect } from "react"
 
 export default function Protectedroute({children}){
    const navigate=useNavigate()
    const token=localStorage.getItem('token')
    useEffect(()=>{
     
          if( !token){
        navigate('/login')
    } 
    },[navigate,token])

  
      return token ? children:null;
 }