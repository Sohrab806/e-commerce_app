import { useState } from "react"
import { useContext } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import { AuthContext } from "../component/AuthContext"





export default function Login(){

    const {loadUser}=useContext(AuthContext)
    const navigate=useNavigate()
   const [value,setvalue]=useState({
     email:"",
     password:""
   }) 
   
const handleSubmit= async(e)=>{
    e.preventDefault()
    
    try{
            
        const res= await axios.post('http://localhost:8080/auth/login',{
            email: value.email,
            password: value.password
        })
console.log('res',res)
      
      localStorage.setItem("token",res.data.userToken)
      
      localStorage.setItem("expireIn",res.data.expireIn )

      

      await loadUser()

      navigate('/home')
    
    }catch(e){
        if(e.response){
            alert(e.response.data.message)
        }
        else{
            alert('login failed!! something went wrong')
        }


    }
    
}

const handleChange=(e)=>{

    setvalue(
        {  ...value ,
            [e.target.name]:e.target.value
        }
    )

}
  return(
    <div className="min-h-screen flex justify-center items-center bg-teal-400 py-6  ">
        <div className=" bg-white h-2/3   w-2/3   max-md:h-2/4   shadow-2xl rounded-md   ">


        <div className=" md:flex ">
              <div className=" md:w-1/2">
          <img className="w-full h-full object-cover sm:rounded-t-md md:rounded-l-md" src="https://i.ibb.co.com/9k4vgFVJ/15256.jpg" alt="15256" border="0" />

           </div>

          <div className=" lg:w-1/2 lg:flex lg:flex-col lg:justify-center " >

          <form onSubmit={handleSubmit} className="  max-md:flex max-md:flex-col max-md:items-center lg:flex lg:flex-col lg:items-center lg:w-full  p-6">


            

            <div  className="flex flex-col">
            <label htmlFor="">Email:</label>
            <input className="input" type="email" value={value.email} onChange={handleChange} name="email" id="" placeholder="Write your name" />
            </div>
             
            <div className="flex flex-col">
            <label htmlFor="">Password</label>
            <input className="input" type="password"  value={value.password} onChange={handleChange}name="password" id="" placeholder="Write your name" />
            
             
          </div>
          <div className="  h-19 flex flex-col  items-center">
          <button type="submit" className="w-50 rounded-xl  h-9 bg-teal-300" >Login</button>
          <p>Don't have an account?Register</p>
        

          </div>
              </form>
          </div>

         </div>
          
        </div>

         
    </div>
  )
}