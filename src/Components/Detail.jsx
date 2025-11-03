import React, { useContext, useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ProductContext } from '../Utils/Context'
import axios from '../Utils/axios'
import { toast } from 'react-toastify'

function Detail() {
  const navigate = useNavigate()
  const {product, setProduct} = useContext(ProductContext)
  const [singleProduct, setSingleProduct] = useState(null)
  const {id} = useParams()
  // const getsingleProduct = async (id)=>{
  //   try {
  //     const {data} = await axios.get(`/products/${id}`)
  //     setSingl eProduct(data)
  //   } catch (error) {
  //     console.log(error)
  //   }
  // }

  useEffect(()=>{
    if(!singleProduct){
      setSingleProduct(product.filter((p)=>p.id==id)[0])
    }
  },[])

  const deleteProduct = (id)=>{

    toast.warn(
      <div>
        <p>Are you sure you want to delete this product?</p>
        <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
          <button
            onClick={() => confirmDelete()}
            style={{ background: "red", color: "#fff", border: "none", padding: "5px 10px", borderRadius: "5px" }}
          >
            Yes
          </button>
          <button
            onClick={() => toast.dismiss()}
            style={{ background: "gray", color: "#fff", border: "none", padding: "5px 10px", borderRadius: "5px" }}
          >
            No
          </button>
        </div>
      </div>,
      { autoClose: false, closeOnClick: false }
    );

      
      
  }

  const confirmDelete=()=>{
    toast.dismiss()
    const updatedProducts = product.filter((p)=>p.id != id)
      setProduct(updatedProducts)
      localStorage.setItem('products', JSON.stringify(updatedProducts))
      navigate('/')
    toast.success("Product deleted successfully")
  }
  return (
    <>
    {singleProduct ? <div className='w-full h-screen flex justify-center '>
        <div className='w-screen h-screen flex gap-10  px-30 py-10 overflow-x-hidden'>
            <img src={singleProduct.image} alt="" className='h-[80%] w-[50%]' />
            <div className='flex w-full items-start p-10 gap-5 flex-col  '>
                <h1 className='text-3xl font-semibold'>{singleProduct.title}</h1>
                <h3 className='text-zinc-400 text-xl font-bold'>{singleProduct.category}</h3>
                <h2 className='text-green-600 text-xl font-bold'>${singleProduct.price}</h2>
                <p className='text-justify'>{singleProduct.description}</p>
                <div className='w-[60%] h-content px-10 flex justify-between gap-10'>
                    <Link className='px-4 py-2 rounded-md bg-blue-500 shadow-md w-32 text-white font-semibold text-center' to={`/edit/${singleProduct.id}`}>Edit</Link>
                <button className='px-4 py-2 rounded-md bg-red-500 shadow-md w-32 text-white font-semibold text-center cursor-pointer' onClick={()=>deleteProduct(singleProduct.id)}>Delete</button>
                </div>
            </div>
        </div>
    </div> : <h1 className='text-5xl'>Loading...</h1>}
    </>
  )
}

export default Detail