import React, { useContext, useEffect, useState } from 'react'
import Nav from './Nav'
import { Link, useLocation } from 'react-router-dom'
import { ProductContext } from '../Utils/Context'
import axios from '../Utils/axios'

function Home() {
  const {product} = useContext(ProductContext)

  
  const [filteredProduct, setFilteredProduct] = useState(null)
  const {search} = useLocation()
  const category = decodeURIComponent(search.split('=')[1])
  // console.log(category)
  const getproductbycategory = async ()=>{
    const {data} = await axios.get(`/products/category/${category}`)
    setFilteredProduct(data)
  }

  useEffect(()=>{
    if(!product) return

    if(!category ||category === 'undefined'){
       setFilteredProduct(product.filter((p)=>p !== null && p!==undefined))
      // console.log(setFilteredProduct)  
    }
    if(category != 'undefined'){
      // getproductbycategory()
      setFilteredProduct(product.filter((p)=>p.category == category))
    }
  },[category,product])
  // console.log(category)
  // console.log(filteredProduct)
  
  return (
    <>
    <div className='w-screen h-screen flex flex-wrap'>
        <Nav />
        {product ? <div className="w-[85%] h-full flex flex-wrap gap-10 pl-30 py-10 overflow-y-scroll overflow-x-hidden ">
          {filteredProduct && filteredProduct.map((items,index)=>{
            return(
              <Link to={`/detail/${items.id}`} key={index} className='w-[18%] h-[50vh] flex flex-col gap-3 shadow-lg rounded-md hover:shadow-2xl hover:scale-105 duration-300 '>
            <div className='w-full h-[70%] px-2 ' >
              <img src={items.image} className='w-full h-full object-fit' alt="" />
            </div>
            <div className='w-full text-center'>
              <h1 className='text-xs text-center px-2'>{items.title}</h1>
              <p className='text-green-700 font-bold'>${items.price}</p>
              </div>
          </Link> 
            )
          })}
        </div> : <h1 className='text-5xl'>Loading...</h1>}
      </div>
    </>
  )
}

export default Home