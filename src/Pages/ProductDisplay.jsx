import axios from "axios"
import { useEffect,useState } from "react"
import Layout from "../Layout/Layout"
import { useCart } from "../component/CartContext"


export default function ProductDisplay(){
    const [value,setValue]=useState([])
    const [loading,setLoading]=useState(true)
    const [selector,setSelector]=useState('electronics')
    const {addToCart}=useCart()

 useEffect(()=>{
  const  fetch=async()=>{
    try{
        setLoading(true)
    const res=await axios.get(`http://localhost:8080/product/${selector}/list`)
       setValue(res.data.products)
       setLoading(false)

    

    }catch(e){
        console.log(e)
    }
 

    }

    fetch()

 },[selector])

 useEffect(()=>{
    console.log("value recieved")
  
 },[value])

    return(
<Layout>

 

        <div>
            <section>
                <h1>All rproduct</h1>
            </section>
            <section>
              <div className="mb-10">
             <button
  onClick={() => setSelector("electronics")}
  className={`relative px-2 pb-2 text-sm
    ${selector === "electronics" ? "text-teal-400" : "text-black"}
  `}
>
  Electronics
  <span
    className={`absolute left-0 bottom-0 h-[2px] w-full bg-teal-400
      transform origin-left
      transition-transform duration-300 ease-out
      ${selector === "electronics" ? "scale-x-100" : "scale-x-0"}
    `}
  />
</button>

            <button
  onClick={() => setSelector("books")}
  className={`relative px-2 pb-2 text-sm
    ${selector === "books" ? "text-teal-400" : "text-black"}
  `}
>
  Books
  <span
    className={`absolute left-0 bottom-0 h-[2px] w-full bg-teal-400
      transform origin-left
      transition-transform duration-300 ease-out
      ${selector === "books" ? "scale-x-100" : "scale-x-0"}
    `}
  />
</button>

             <button
  onClick={() => setSelector("clothing")}
  className={`relative px-2 pb-2 text-sm
    ${selector === "clothing" ? "text-teal-400" : "text-black"}
  `}
>
  clothing
  <span
    className={`absolute left-0 bottom-0 h-[2px] w-full bg-teal-400
      transform origin-left
      transition-transform duration-300 ease-out
      ${selector === "clothing" ? "scale-x-100" : "scale-x-0"}
    `}
  />
</button>

            </div>
            </section>
            <section>

                {loading ?<><h1>Loading.......</h1></>: (
            
                 <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">

            {
                value.map((e)=>(
                   <div key={e._id} className="  w-70 md:w-70 bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300 border border-gray-200 flex flex-col h-full  items-center">
                    
                     <div className=" flex h-64 overflow-hidden     items-center m-2  ">

                        
                              <img className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-105" src={e.productImage} alt={e.productName} />
                        
                     </div>
                      <p  className="p-1 font-medium text-lg text-black">{e.productName}</p>
                     <div className=" text-black w-full flex  justify-between px-2 items-center h-1/3  ">
                    
                     
                     <p className=" text-black font-medium text-smd">Price:{e.price}</p>
                     <button onClick={()=>{
                      addToCart(e)
                     }} className="btn bg-teal-500 text-black border-none">Buy now</button>
                     </div>
                      
                   </div>
                ))
            }
            </div>


                       
                )}
              

            </section>
           
            

        </div>
    
</Layout>
       

    )
}