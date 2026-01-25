import axios from "axios";
import AdminLayout from "./AdminLayout";
import { useState,useEffect } from "react";

export default function ProductList(){
const [value,setvalue]=useState([])

    useEffect(()=>{
        const fetch=async()=>{
           try{
            const res=await axios.get('http://localhost:8080/product/electronics/list')
            console.log(res.data)
            setvalue(res.data.products)
        }catch(e){
            if(e.response){
             alert('failed to fetch data : ',e.response.data.messae)
            }

        }
        }
        fetch()
        
    },[])
    if(value.length===0){
        return(
            <AdminLayout>
                <h1>Loading.....</h1>
            </AdminLayout>
        )
    }
    return(
        <AdminLayout>
            <h1>ProductList</h1>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-6">

            {
                value.map((e)=>(
                   <div className="  w-70 md:w-70 bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300 border border-gray-200 flex flex-col h-full  items-center">
                     <p  className="p-1 text-black">{e.productName}</p>
                     <div className=" flex h-64 overflow-hidden     items-center m-2  ">

                        {}
                              <img className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-105" src={e.productImage} alt="" />
                        
                     </div>
                     <div className="  bg-gray-900 text-black w-full flex  justify-between px-2 items-center h-1/3  ">
                    
                     
                     <p className=" text-teal-300">Price:{e.price}</p>
                     <button className="btn">Buy now</button>
                     </div>
                      
                   </div>
                ))
            }
            </div>
        </AdminLayout>
    )

}