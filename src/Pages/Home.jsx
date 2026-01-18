import axios from "axios"
import Layout from "../Layout/Layout"
import { useState,useEffect ,useContext} from "react"
import { UserOutlined , DollarOutlined } from "@ant-design/icons"
import { Archive ,PackageOpen  } from "lucide-react"
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { AuthContext } from "../component/AuthContext"
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useNavigate } from "react-router-dom"


export default function Home(){
  const {user ,loading}=useContext(AuthContext)
    const [data,setdata]=useState([])
    const [usercount,setUsercount]=useState({})
    const navigate=useNavigate()
   
    useEffect(()=>{
        const fetch=async()=>{
            try{
            const res=await axios.get('http://localhost:8080/product/all')
            console.log(res.data.productAll)
             if(res.data){

                setdata(res.data.productAll)
             }
             const user=await axios.get('http://localhost:8080/auth/user')
             console.log(user.data)
             if(user.data){
                setUsercount(user.data.user)
             }

            }catch(e){
                console.log(e)
                
            }
        }
        fetch()


    },[])

    if(loading) return <h1> Loading .....</h1>
    return(
      <Layout>
        { user ? (<p>Welcome {user.name}</p>):(<p>please login</p>)}
       <section>
        <div className="relative w-full h-[300px] md:h-[450px] lg:h-[550px] overflow-hidden rounded">
         <img className="h-full w-full object-cover" src="https://i.ibb.co.com/60BJQLqP/cover-2048x1251-jpg.webp" alt="cover 2048x1251 jpg" border="0"></img>
           <div className=" absolute inset-0 bg-black/40"></div>

           <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">
          Big Winter Sale
        </h1>
        <p className="max-w-xl mb-6 text-sm md:text-lg">
          Up to 50% off on electronics, fashion & more
        </p>
        <button className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-lg font-semibold">
          Shop Now
        </button>
        </div>
        </div>
    
       </section>

       <section>
        <h1 className="text-xl md:text-3xl pt-4 text-center font-bold text-teal-400">SMART SHOPPING START HERE</h1>
        <p className="text-center md:text-xl">
            Everything you need, delivered with quality and care. Shop smarter, live better every day
        </p>
        <div className="grid grid-cols-2  md:grid-cols-5 lg:flex lg:justify-center
         gap-6  mt-15">
            
            <div className="flex w-40 sm:w-60 md:w-60 h-20 bg-white shadow shadow-gray-300 rounded">
                <UserOutlined className="px-5"/>
                <p className="text-center items-center justify-center flex">{usercount.length>=500?usercount.length:500+'++'} <span className="text-teal-500 pl-2">Users</span></p>
            </div>
            <div className="flex w-40 sm:w-60 md:w-60 h-20  bg-white shadow shadow-gray-300 rounded">
                <Archive className="flex justify-center items-center- mx-3  h-full"/>
                <p className="flex justify-center items-center"><span className="text-teal-500 pr-1" >Fast</span> delivery</p>
            </div>
        
            <div className="flex w-40 sm:w-60 md:w-60 h-20  bg-white shadow shadow-gray-300 rounded">
                <DollarOutlined  className="flex justify-center items-center- mx-3  h-full"/>
                <p className="flex flex-col md:flex-row justify-center items-center"><span className="text-teal-500 md:pr-2">Payment</span> on Delivery</p>
            </div>
                <div className="flex w-40 sm:w-60 md:w-60 h-20  bg-white shadow shadow-gray-300 rounded">
                  <PackageOpen className="flex justify-center items-center- mx-3  h-full"/>
                <p className="flex flex-col md:flex-row justify-center items-center"> <span className="text-teal-500 pr-1"> Verities</span>of product</p>
            </div>
            

        </div>
       </section>
       <section className="mt-12">
        <h1 className="text-teal-500 text-2xl text-center ">
        Categories
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 place-items-center  mt-10">

            <div className="w-80 hover:shadow-teal-200 hover:shadow-xl  sm:w-60 md:w-100 overflow-hidden rounded-2xl shadow shadow-gray-400 ">

                <div onClick={()=>{
                  navigate('/electronics')
                }}>
                    
                <img className=" h-full w-full object-cover" src="https://i.ibb.co.com/tMB3v1sV/modern-stationary-collection-arrangement.jpg" alt="modern stationary collection arrangement" border="0"></img><img src="" alt="" />
                </div>
                <div>
                    <h1 className=" text-teal-500 text-xl px-3 py-2">ELECTRONICS</h1>
                <p className="text-sm px-3">Lorem ipsum dolor sit amet consectetur adipisicing elit. A, explicabo</p>

                </div>

            </div>

            <div className="w-80 hover:shadow-teal-200 hover:shadow-xl  sm:w-60 md:w-100 overflow-hidden rounded-2xl shadow shadow-gray-400 ">
                
              <div>
           <img src="https://i.ibb.co.com/6cCsr9Yq/smiley-man-thrift-store-front-view.jpg" alt="smiley man thrift store front view" border="0"></img>
               </div>

                <div>
                    <h1 className="text-teal-500 font-medium text-xl px-3 py-2">Clothing</h1>
                <p className="text-sm px-3">Lorem ipsum dolor sit amet consectetur adipisicing elit. A, explicabo</p>

                </div>

            </div>
            <div className="w-80 hover:shadow-teal-200 hover:shadow-xl  sm:w-60 md:w-100 overflow-hidden rounded-2xl shadow shadow-gray-400 ">

                <div>
                <img src="https://i.ibb.co.com/39zdV6J5/various-books-with-spectacles-table.jpg" alt="various books with spectacles table" border="0"></img>    
                
                </div>
                <div>
                    <h1 className="text-teal-500 text-xl px-3 py-2">Books</h1>
                <p className="text-sm px-3">Lorem ipsum dolor sit amet consectetur adipisicing elit. A, explicabo</p>

                </div>

            </div>
          
            
        </div>
        
        </section>
        
            <section className="my-12">
<h1 className="py-12 px-9 text-teal-400 font-bold text-3xl"> Some of the feture product :</h1>
                 <Swiper className="h-[360px] rounded  shadow-gray-200 shadow-xl"
      modules={[Autoplay, Navigation, Pagination]}
      spaceBetween={1}
      slidesPerView={2}
      autoplay={{ delay: 2500 }}
      loop={true}
      navigation
      pagination={{ clickable: true }}
      breakpoints={{
        640: { slidesPerView: 2 },
        1024: { slidesPerView: 4 },
      }}
    >
      {data.slice(0,4).map((item) => (
        <SwiperSlide className="flex justify-center"  key={item._id}>

          <div className=" flex justify-center">
            <div className=" mt-10 w-[220px] h-[250px]  bg-white shadow-xl rounded p-3 text-center">
              <div>

            <img
              src={item.productImage}
              className="w-full h-[180px] object-contain "
            />
              </div>
            <div className=" h-25">

            <h3 className="mt-2 text-sm font-semibold">
              {item.productName}
            </h3>
            <p className="text-teal-500 font-bold">${item.price}</p>
            </div>
              


            </div>
          </div>
          
          
        </SwiperSlide>
      ))}
    </Swiper>
            </section>

            <section>
              <div
  className="w-full h-[300px] bg-cover bg-center rounded-xl"
  style={{
    backgroundImage:
      "url('https://i.ibb.co.com/PvRNJw6R/11104255.jpg')",
      
  }}
>
 <h1 className="text-white h-full w-full  text-2xl lg:text-4xl text-center flex items-center justify-center font-bold  "> Popular product on site</h1>
</div>

            </section>

            

<section className="my-20 px-6 bg-gray-50 py-16 rounded-xl">
  <h2 className="text-3xl font-bold text-center text-teal-500 mb-10">
    What Our Customers Say
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

    <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
      <p className="text-gray-600 text-sm mb-4">
        “Amazing quality and super fast delivery. I received my order in just 2 days!”
      </p>
      <h4 className="font-semibold text-teal-500">— Rahim Ahmed</h4>
    </div>

    <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
      <p className="text-gray-600 text-sm mb-4">
        “Their customer support is really helpful. Payment on delivery made it easy.”
      </p>
      <h4 className="font-semibold text-teal-500">— Nusrat Jahan</h4>
    </div>

    <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
      <p className="text-gray-600 text-sm mb-4">
        “Best online shopping experience so far. Highly recommended!”
      </p>
      <h4 className="font-semibold text-teal-500">— Imran Hossain</h4>
    </div>

  </div>
</section>
<section className="my-20">
 
</section>
<footer className="bg-gray-900 text-gray-300 mt-20">
   <div className="bg-teal-500 text-white px-10  py-20 text-center">
    <h2 className="text-2xl font-bold mb-3">
      Get Exclusive Offers!
    </h2>
    <p className="mb-6">
      Subscribe to receive updates on sales and new products.
    </p>

    <div className="flex flex-col sm:flex-row justify-center gap-3">
      <input
        type="email"
        placeholder="Enter your email"
        className=" border-b border-white bg-white  outline-none  px-4 py-2 rounded text-black w-full sm:w-64"
      />
      <button className="bg-black px-6 py-2 rounded font-semibold">
        Subscribe
      </button>
    </div>
  </div>
  <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

    {/* Brand */}
    <div>
      <h2 className="text-2xl font-bold text-white mb-3">
        SmartShop
      </h2>
      <p className="text-sm">
        Your trusted online store for electronics, fashion & books.
      </p>
    </div>

    {/* Links */}
    <div>
      <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
      <ul className="space-y-2 text-sm">
        <li className="hover:text-teal-400 cursor-pointer">Home</li>
        <li className="hover:text-teal-400 cursor-pointer">Shop</li>
        <li className="hover:text-teal-400 cursor-pointer">Categories</li>
        <li className="hover:text-teal-400 cursor-pointer">Contact</li>
      </ul>
    </div>

    {/* Support */}
    <div>
      <h3 className="text-lg font-semibold text-white mb-3">Support</h3>
      <ul className="space-y-2 text-sm">
        <li className="hover:text-teal-400 cursor-pointer">Help Center</li>
        <li className="hover:text-teal-400 cursor-pointer">Returns</li>
        <li className="hover:text-teal-400 cursor-pointer">Privacy Policy</li>
        <li className="hover:text-teal-400 cursor-pointer">Terms & Conditions</li>
      </ul>
    </div>

    {/* Contact */}
    <div>
      <h3 className="text-lg font-semibold text-white mb-3">Contact</h3>
      <p className="text-sm">📍 Dhaka, Bangladesh</p>
      <p className="text-sm">📞 +880 1234 567890</p>
      <p className="text-sm">✉️ support@smartshop.com</p>
    </div>

  </div>

  {/* Bottom bar */}
  <div className="border-t border-gray-700 py-4 text-center text-sm">
    © {new Date().getFullYear()} SmartShop. All rights reserved.
  </div>
</footer>





      </Layout>
    )
}