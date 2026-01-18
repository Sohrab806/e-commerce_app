import { useState,useEffect } from "react";
import AdminLayout from "./AdminLayout";
import { Plug,Shirt,BookMarked } from "lucide-react";
import axios from "axios";

export default function ProductEntry(){
    const[selector,setSelector]=useState("electronics")
     const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  useEffect(() => {
  setvalue(formTemplates[selector]);
}, [selector]);
  const formTemplates = {
  electronics: {
    productName: "",
    price: "",
    details: "",
    subCategory: "",
    model: "",
    brand: ""
  },

  books: {
    productName: "",
    price: "",
    details: "",
    subCategory: "",
    author: "",
    isbn: ""
  },

  cloth: {
    productName: "",
    price: "",
    details: "",
    subCategory: "",
    size: "",
    material:"",
    color: ""
  }
};



  const [value, setvalue]=useState(
    formTemplates[selector]
    // productName:"",
    // price:"",
    // details:"", 
    // subCategory:"",
    // model:"",
    // brand:""



  )

 const handlesubmit=async(e)=>{
    e.preventDefault()
    let imgUrl=null;
    console.log('image came')
    if(image){
        const formData=new FormData()
        formData.append("image",image)

        try{
             const imgbbresponce= await fetch("https://api.imgbb.com/1/upload?key=f9356869104abe017b408d47869a8755",
                {
                    method:'POST',
                    body:formData
                }
             )

             const imgbbData=await imgbbresponce.json()
             if(imgbbData.success){
                imgUrl=imgbbData.data.url
                console.log('img',imgUrl)
             }else{
                alert('image upload failed')
                return
             }

        }catch(e){
           console.log(e)
           alert('image upload failed')
        }
    }
     
       const productData={
           productName:value.productName,
           price: value.price,
           details: value.details, 
           subCategory: value.subCategory,
        //    model: value.model,
        //    brand: value.brand,
           productImage: imgUrl
       }

       if(selector=="electronics"){
        productData.model=value.model
        productData.brand=value.brand

       }
       if(selector=="cloth"){
      productData.size=value.size
      productData.material=value.material
      productData.color=value.color

       }
       if(selector=="books"){
        productData.author=value.author
        productData.isbn=value.isbn

       }
       console.log(productData)

       try {
        console.log(`selector is a ${selector}`)
    const res = await axios.post(`http://localhost:8080/product/${selector}/entry`, productData
);

    const result = res.data
    console.log("Product saved to MongoDB:", result);
    alert("Product added successfully!");

    // Reset form
    setvalue(
        formTemplates[selector]
    //     {
    // productName:"",
    // price:"",
    // details:"", 
    // subCategory:"",
    // model:"",
    // brand:""
    // }
    );
    setImage(null);
    setPreview(null);
  } catch (err) {
    console.error(err);
    alert("Failed to save product");
  }


  }

  const handlechange=(e)=>{
 setvalue({
    ...value,
    [e.target.name]:e.target.value
 }
 )

  }
 

   const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);

    // create preview URL
    setPreview(URL.createObjectURL(file));
  };
    return(
<AdminLayout>
    <div className="bg-white shadow-2xl w-90 rounded-md  p-5 md:w-full lg:flex lg:justify-center  ">

       
        
        <form onSubmit={handlesubmit} className="my-5 bg-white p-4 shadow-2xl lg:w-90 rounded " >
             <section className="mb-12 mt-7">
               
            <button type="button" onClick={()=>{
                setSelector('electronics')
            }} className={ selector=="electronics"? "mr-2 text-white bg-black p-2 rounded":"mr-2 hover:bg-teal-500 bg-teal-200 p-2 rounded"}> <Plug /></button>
            <button type="button" onClick={()=>{
                setSelector("cloth")
            }} className={selector=="cloth"? "mr-2 bg-black text-white  p-2 rounded":"mr-2 bg-teal-200 hover:bg-teal-500 p-2 rounded"}> <Shirt /></button>
            <button type="button" onClick={()=>{
                setSelector("books")
            }} className={selector=="books"? "bg-black text-white p-2 rounded":"bg-teal-200 hover:bg-teal-400 p-2 rounded"}><BookMarked /></button>
        </section>
            <div  className="mb-5 flex flex-col">
               <label htmlFor="">ProductName</label>
            <input className="forminput" type="text" name="productName" id="" placeholder="write here" value={value.productName} onChange={handlechange} />
            </div>
            <div  className="  mb-5 flex flex-col">
               <label htmlFor="">price</label>
            <input className="forminput" type="number" name="price" id="" placeholder="write here" value={value.price} onChange={handlechange} />
            </div>
            <div  className="mb-5 flex flex-col">
               <label htmlFor="">details</label>
            {/* <input className="forminput" type="textarea" name="" id="" placeholder="write here" /> */}
          <textarea className="w-full md:w-70 lg:w-70 min-h-32 resize-none rounded-lg border border-gray-300 
             px-4 py-3 text-sm text-gray-900 placeholder-gray-500
             focus:border-blue-50 focus:outline-none focus:ring-1 focus:ring-blue-100
             transition-all duration-400"name="details" id="" value={value.details} onChange={handlechange}></textarea>
       
            </div>
       
            <div  className=" mb-5 flex flex-col">
               <label htmlFor="">subcategory</label>
            <input className="forminput" type="text" name="subCategory" id="" placeholder="write here" value={value.subCategory} onChange={handlechange} />
            </div>
            {selector=="electronics" &&( <>
                        <div  className="mb-5 flex flex-col">
               <label htmlFor="">model</label>
            <input className="forminput" type="text" name="model" id="" placeholder="write here" value={value.model } onChange={handlechange}/>
            </div>
            <div  className="mb-5 flex flex-col">
               <label htmlFor="">Brand</label>
            <input className="forminput" type="text" name="brand" id="" placeholder="write here" value={value.brand} onChange={handlechange} />
            </div>
            </>) }

            {selector=="cloth" &&( <>
                        <div  className="mb-5 flex flex-col">
               <label htmlFor="">brand</label>
            <input className="forminput" type="text" name="brand" id="" placeholder="write here" value={value.brand } onChange={handlechange}/>
            </div>
            <div  className="mb-5 flex flex-col">
               <label htmlFor="">size</label>
            <input className="forminput" type="text" name="size" id="" placeholder="write here" value={value.size} onChange={handlechange} />
            </div>
            
            <div  className="mb-5 flex flex-col">
               <label htmlFor="">Material</label>
            <input className="forminput" type="text" name="material" id="" placeholder="write here" value={value.material} onChange={handlechange} />
            </div>
            <div  className="mb-5 flex flex-col">
               <label htmlFor="">Color</label>
            <input className="forminput" type="text" name="color" id="" placeholder="write here" value={value.color} onChange={handlechange} />
            </div>
            </>) }

            {
                selector=="books" && (
                    <>
                     <div  className="mb-5 flex flex-col">
               <label htmlFor="">AuthorName</label>
            <input className="forminput" type="text" name="author" id="" placeholder="write here" value={value.author } onChange={handlechange}/>
            </div>
            <div  className="mb-5 flex flex-col">
               <label htmlFor="">ISBN</label>
            <input className="forminput" type="text" name="isbn" id="" placeholder="write here" value={value.isbn} onChange={handlechange} />
            </div>
                    </>
                )
            }

               <div>
      <input 
        type="file" 
        accept="image/*" 
        onChange={handleImageChange}
        name="img"
      />

      {preview && (
        <img 
          src={preview} 
          alt="Preview" 
          style={{ width: "200px", marginTop: "10px", borderRadius: "8px" }}
        />
      )}
    </div>
  <div className="mt-2 w-full md:w-70 lg:w-70">
<button type="submit" className=" w-full px-3 py-2 rounded bg-teal-300 cursor-pointer">submit</button>        
  </div>
    
        </form>
    </div>
</AdminLayout>
    )
}