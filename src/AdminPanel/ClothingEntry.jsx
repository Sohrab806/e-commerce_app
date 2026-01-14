import { useState } from "react";
import AdminLayout from "./AdminLayout";

export default function ClothingEntry(){
     const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [value, setvalue]=useState({
    productName:"",
    price:"",
    details:"", 
    subCategory:"",
    author:"",
    isbn:""



  })

 const handlesubmit=async(e)=>{
    e.preventDefault()
    let imgUrl='';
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
           author: value.author,
           isbn: value.isbn,
           productImage: imgUrl
       }
       console.log(productData)

       try {
    const res = await fetch("http://localhost:8080/product/electronics/entry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(productData),
    });

    const result = await res.json();
    console.log("Product saved to MongoDB:", result);
    alert("Product added successfully!");

    // Reset form
    setvalue({
    productName:"",
    price:"",
    details:"", 
    subCategory:"",
    author:"",
    isbn:""
    });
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
             transition-all duration-200"name="details" id="" value={value.details} onChange={handlechange}></textarea>
       
            </div>
       
            <div  className=" mb-5 flex flex-col">
               <label htmlFor="">subcategory</label>
            <input className="forminput" type="text" name="subCategory" id="" placeholder="write here" value={value.subCategory} onChange={handlechange} />
            </div>
            <div  className="mb-5 flex flex-col">
               <label htmlFor="">AuthorName</label>
            <input className="forminput" type="text" name="author" id="" placeholder="write here" value={value.author } onChange={handlechange}/>
            </div>
            <div  className="mb-5 flex flex-col">
               <label htmlFor="">ISBN</label>
            <input className="forminput" type="text" name="isbn" id="" placeholder="write here" value={value.isbn} onChange={handlechange} />
            </div>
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
<button type="submit" className=" w-full px-3 py-2 rounded bg-teal-300">submit</button>        
  </div>
    
        </form>
    </div>
</AdminLayout>
    )
}