import React from 'react'
import { useContext, useState } from 'react'
import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ProductContext } from '../Utils/Context'
import { nanoid } from 'nanoid'
import { useParams } from 'react-router-dom'
import { toast } from 'react-toastify'

function Edit() {
    const navigate = useNavigate()
    const { product, setProduct } = useContext(ProductContext)
    const { id } = useParams()
    // console.log(id)
    const currentProduct = product.filter((p)=> p.id == id)[0]

    const [editproduct, setEditproduct] = useState(currentProduct)
    // console.log(currentProduct)

    const [title, setTitle] = useState(currentProduct.title)
    const [image, setImage] = useState(currentProduct.image)
    const [category, setCategory] = useState(currentProduct.category)
    const [price, setPrice] = useState(currentProduct.price)
    const [description, setDescription] = useState(currentProduct.description)



    const handleSubmit = (e) => {
        e.preventDefault()
        if(!title || !image || !category || !price || !description){
            toast.warning('Please fill all the fields')
            return
        }
        const updatedProduct = {
            id: currentProduct.id,
            title,
            image, 
            category,
            price,
            description
        }
        // setEditproduct([...editproduct,{[e.target.name]: e.target.value}])

        const pi = product.findIndex((p)=>p.id == currentProduct.id)
        
        const copyData = [...product]
        copyData[pi] = {...product[pi], ...updatedProduct}
        // console.log(copyData)
        setProduct(copyData)
        localStorage.setItem("products", JSON.stringify(copyData))
        navigate(-1)
        toast.success("Product edited")
    }

    return (
        <>
            <div className='w-screen p-[5%] h-screen flex justify-center items-center'>
                <form action="" className='w-[80%] h-screen flex flex-col items-center rounded-md  p-5 gap-3'>
                    <div className='w-[70%] flex'><h1 className='text-2xl self-start text-center my-3 '>Edit Product</h1></div>
                    <input type="url"
                    name='image'
                        placeholder='image url'
                        className='w-[70%] text-1xl px-5 font-semibold  text-zinc-600 py-2  rounded-md  outline-none bg-zinc-200'
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    />
                    <input type="text"
                    name='title'
                        placeholder='title'
                        className='w-[70%] text-1xl px-5 font-semibold  text-zinc-600 py-2  rounded-md  bg-zinc-200 outline-none'
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    />
                    <div className='w-[70%] flex  justify-between'>

                        <input type="text"
                        name='category'
                            placeholder='category'
                            className='w-[45%] text-1xl px-5 font-semibold  text-zinc-600 py-2  rounded-md  bg-zinc-200 outline-none'
                        onChange={(e) => setCategory(e.target.value)}
                        value={category}
                        />
                        <input type="number"
                        name='price'
                            placeholder='price'
                            className='w-[45%] text-1xl px-5 font-semibold  text-zinc-600 py-2  rounded-md bg-zinc-200 outline-none'
                        onChange={(e) => setPrice(e.target.value)}
                        value={price}
                        />
                    </div>
                    <textarea name="description" id="" cols="30" rows="5" className='w-[70%] text-1xl px-5 font-semibold  text-zinc-600 py-2  rounded-md bg-zinc-200 outline-none' placeholder='product description'
                    onChange={(e) => setDescription(e.target.value)}
                     value={description}
                     ></textarea>

                    <div className='w-[70%] mt-5'><button type="submit" onClick={handleSubmit} className='self-start rounded-md border border-blue-300 py-2 px-4 text-blue-600'>Edit product</button></div>
                </form>
            </div>
        </>
    )
}

export default Edit