import { useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"

export default function Register(){
    const navigate=useNavigate()
    const [value,setvalue]=useState({
        name:"",
        email:"",
        password:"",
        confirmpassword:""
    })
const handleSubmit=async(e)=>{
    e.preventDefault()
    console.log('here')
    try{
        const res= await axios.post('http://localhost:8080/auth/register',{
            name:value.name,
            email:value.email,
            password:value.password,
        

        })

        alert(res.data.message)

        navigate('/login')


    }catch(e){
     if(e.response){
                console.log("Backend error:", e.response.data.message)
                alert(e.response.data.message)
            }else{
                  console.log("something went wrong ",e)

            alert('failed to submit data something went wrong')
            }
    }
}
    const handleChange=(e)=>{
       
        setvalue({
            ...value,
            [e.target.name]:e.target.value
    })
    }
    return(
        // main div-screen
        
        <div className="bg-teal-400 min-h-screen flex justify-center items-center">
            {/* register div */}

            <div className="bg-white w-2/3 h-2/3 rounded-t-md md:flex  ">
                
                {/* image */}
                  <div className="md:w-1/2 ">
                    <img className=" drop-shadow-2xl w-full h-full object-cover rounded-t-md" src="https://i.ibb.co.com/hF9NBQ2g/Sandy-Bld-02-Single-06.jpg" alt="Sandy-Bld-02-Single-06" border="0"></img>
                  </div>

                  {/* label div */}

                <div className="  p-5 md:w-1/2 lg:flex lg:justify-center">

                    {/* labels */}

                    <form onSubmit={handleSubmit}  className="">
                         <div className="flex flex-col">
                       
                   <label className="" htmlFor="">name</label>
                   <input className="input" type="text" name="name" onChange={handleChange} value={value.name} id="" />
                    </div>

                    <div className="flex flex-col">
                   <label className="" htmlFor="">Email</label>
                   <input className="input" type="text" name="email" onChange={handleChange} value={value.email} id="" />
                    </div>

                    <div className="flex flex-col">
                   <label className="" htmlFor="">Password</label>
                   <input className="input" type="password" name="password" id="" onChange={handleChange} value={value.password} />
                    </div>

                    <div className=" flex flex-col w-35">
                   <label className="" htmlFor="">Confirm Password</label>
                   <input className="input" type="password" name="confirmpassword" id="" onChange={handleChange} value={value.confirmpassword} />
                    </div>

                    <div className="  flex justify-center items-center flex-col ">
                    <button type="submit" className=" hover:bg-teal-800 mt-2  bg-teal-200 w-3/4 h-8 rounded-2xl text-white">Singup</button>
                     <p className="">Already have an Account? sign in</p>
                </div>

                    </form>
                   
                
                   

                 </div>

                  
                 
            </div>
        </div>
    )
}