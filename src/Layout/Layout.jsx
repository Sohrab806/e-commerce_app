import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Shirt ,Cross} from "lucide-react";
import { faMagnifyingGlass,faBars } from "@fortawesome/free-solid-svg-icons";
import { DownOutlined,TagOutlined,LaptopOutlined,BookOutlined ,SettingOutlined,SafetyOutlined} from "@ant-design/icons";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import CartDrawer from "../component/CartDrawer";
import { useCart } from "../component/CartContext";

export default function Layout(prop){
    const navigate=useNavigate()
    const [isCategoriesopne,setCategoriesopen]=useState(false)
    const [isElectronicsopne,setElectronicsopen]=useState(false)
    const [isClothingopne,setClothingopen]=useState(false)
    const [isBooksopne,setBooksopen]=useState(false)
 const token=localStorage.getItem('token')

    useEffect(()=>{
      
   
    const expireIn=localStorage.getItem('expireIn')
    const remainingtime=expireIn*1000
    // const remainingtime=expireIn*1000
   if(remainingtime<=0){
    localStorage.removeItem('token')
    alert('session expire')
    navigate('/login')
   }
const timeout=setTimeout(()=>{
    alert('session expire')
    localStorage.removeItem('token')
    navigate('/login')
},remainingtime)
   return () => clearTimeout(timeout);

    },[navigate])

    const { setCartOpen, cartItems } = useCart();



    return(

    <div className=" flex flex-col min-h-screen">
           <nav className="  h-16 top-0 left-0 z-50  sticky bg-teal-400 flex justify-between  items-center">
            <div className="  flex ">
                <button className="md:hidden   hover:bg-teal-200 rounded-sm ml-3 hover:opacity-50">  <FontAwesomeIcon   icon={faBars}></FontAwesomeIcon> </button>

                <h1 className="ml-8 max-sm:ml-2 max-sm:hidden">BrandName</h1>
            </div>

            <div className="bg-white opacity-90 max-sm:w-55 w-80 h-9 rounded-4xl flex  justify-between items-center"> <input  type="text" placeholder="search" className="bg-emerald-50 max-sm:w-46  shadow outline-none w-80 h-9  rounded-4xl p-4 border-white " /> <FontAwesomeIcon className="p-2 max-sm:p-1 " icon={faMagnifyingGlass} /> </div>

            <div className=" lg:block hidden">
                <ul className=" flex w-70 justify-around  ">
                    <Link to={'/'}><li>Home</li></Link>
                    <Link><li>Products</li></Link>
                    <Link><li>about</li></Link>
                    <Link><li>contact</li></Link>
                </ul>
            </div>
                 <div>
     

                 </div>
            <div className="  flex justify-center  items-center ">
                               <button
  onClick={() => setCartOpen(true)}
  className="relative mr-3"
>
  🛒
  {cartItems.length > 0 && (
    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
      {cartItems.length}
    </span>
  )}
</button>
               { token? ( <button onClick={()=>{
                localStorage.removeItem('token')
                navigate('/login')
               }} className=" cursor-pointer bg-white w-16  h-8 rounded-sm mr-2  ">
                    Logout
                </button>):(
                     <button className=" cursor-pointer bg-white w-16  h-8 rounded-sm p-2 mr-2  ">
                    Login
                </button>
                )}
            </div>
        </nav> 
           {/* sidebar  */}
        <div className=" bg-teal-50 flex flex-1">
            <aside className=" border border-gray-200 bg-teal-50 shadow-md   md:flex  w-40 hidden h-[calc(100vh-4rem)] top-16 sticky  justify-center overflow-y-auto">

             
                
                    
            
             <div className="  flex flex-col justify-between w-full  ">
                 <div className=" hover:cursor-pointer transform transition-transform duration-300 ease-in-out text-gray-800 space-x-2 my-3 w-full ">
                   <div className="hover  w-full" onClick={()=>(
                    setCategoriesopen(!isCategoriesopne)
                     )}    > <TagOutlined style={{color: "red"}}/>  Categories  <DownOutlined className={`text-xs ${isCategoriesopne?``:"rotate-180"}` }/> </div> 

                   

                     {
                        isCategoriesopne && <>
                        <ul className="  text-gray-600 pl-3  w-full ">
                        <Link> <li onClick={()=>{
                            setElectronicsopen(!isElectronicsopne)
                        }} className="my-4 hover"><LaptopOutlined style={{color:"teal"}} /><span className="p-1" >Electronics</span> <DownOutlined className={`text-xs ${isCategoriesopne?``:"rotate-180"}` }/> </li>
                        </Link>
                        {
                            isElectronicsopne && <div className="mx-6">
                        <Link><li className="hover">home</li></Link>
                        <Link><li className="hover">home</li></Link>
                        <Link><li className="hover">home</li></Link>
                      
                            </div>
                        }
                        <Link> <li onClick={()=>{
                            setClothingopen(!isClothingopne)
                        }} className="my-4 flex hover"> <Shirt className="size-5" style={{color:"teal"}}/><span>Clothing <DownOutlined className={`text-xs ${isCategoriesopne?``:"rotate-180"}` } /> </span> </li></Link>
                         {
                            isClothingopne && <div className="mx-5">
                       
                        <Link ><li className="hover">home</li></Link>
                        <Link ><li className="hover">home</li></Link>
                        <Link ><li className="hover">home</li></Link>
                        <Link ><li className="hover">home</li></Link>
                       
                            </div>
                        }
                        <Link> <li onClick={()=>{
                            setBooksopen(!isBooksopne)
                        }} className="hover"> <BookOutlined style={{color:"teal"}} />  <span> Books </span><DownOutlined className={`text-xs ${isCategoriesopne?``:"rotate-180"}` }/></li></Link>
                         {
                            isBooksopne && <div className="m-5">
                        <Link><li className="hover">home</li></Link>
                        <Link><li className="hover">home</li></Link>
                        <Link><li className="hover">home</li></Link>
                        <Link><li className="hover">home</li></Link>
                        <Link><li className="hover">home</li></Link>
                        
                            </div>
                        }
                       
                    </ul>
                        </>
                    }


                    </div>

                   

                       <div className="">
             <ul className="w-full ">
                        <Link><li className="px-4 hover"><SettingOutlined className="pr-1" />Settings</li ></Link>
                        <Link><li className="px-4 hover"><SafetyOutlined className="pr-1" />Saftey center</li></Link>
                        <Link><li className="flex w-fit px-3 hover">    <Cross className="size-5" /><span className="pl-1">Premium Care</span></li></Link>
                </ul>
                </div>
                    
                </div>
              

             
    
                  
                
            </aside>
               <CartDrawer/>
        <main className="flex-1 overflow-y-auto p-3 bg-white shadow w-full  ">
         {prop.children}
        </main>
        </div>


    </div>

    )
}