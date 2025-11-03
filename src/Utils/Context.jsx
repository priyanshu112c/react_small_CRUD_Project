import React, { createContext, useEffect, useState } from 'react'
import axios from './axios'

export const ProductContext = createContext()

function Context(props) {
    const [product, setProduct] = useState(JSON.parse(localStorage.getItem('products')) || [])
    

    
      const getProducts = async ()=>{
          const data = await axios.get('/products').then((res)=>res.data).catch((err)=>console.log("Something went wrong",err))
          // console.log(data)
          setProduct(data)
          localStorage.setItem('products',JSON.stringify(data))
      }
      console.log(product)
        useEffect(()=>{
          if(product.length === 0){
            getProducts()
          }
            
        },[])

    
    return (
        <>
    {<ProductContext.Provider value={{product, setProduct}}>{props.children}</ProductContext.Provider>}
    </>
  )
}

export default Context