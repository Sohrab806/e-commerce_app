import axios from "axios"
import { useEffect,useState } from "react"
import Layout from "../Layout/Layout"


export default function ProductDisplay(){

    const [selector,setSelector]=useState('electronics')

 useEffect(()=>{
  const  fetch=async()=>{
    const res=await axios.get(`http://localhost:8080/product/${selector}/list  `)
    
     console.log('electronics',res)

    }

    fetch()

 },[])
    return(
<Layout>

 

        <div>
            <section>
                <h1>All rproduct</h1>
            </section>
            <section>
              <div>
              <button> </button>
              <button> </button>
              <button> </button>
            </div>
            </section>
            <section>

            </section>
           
            

        </div>
    
</Layout>
       

    )
}