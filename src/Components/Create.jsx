import React, { useContext, useState } from 'react'
import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ProductContext } from '../Utils/Context'
import { nanoid } from 'nanoid'
import { toast } from 'react-toastify'

function Create() {

    const navigate = useNavigate()

    const [title, setTitle] = useState('')
    const [image, setImage] = useState('')
    const [category, setCategory] = useState('')
    const [price, setPrice] = useState('')
    const [description, setDescription] = useState('')
    const { product, setProduct } = useContext(ProductContext)


    const handleSubmit = (e) => {
        e.preventDefault()
        if(title.length !==0 && image.length !==0 && category.length !==0 && price.length !==0 && description.length !==0){
        const newproduct = { id : nanoid(), title, image, category, price, description }
        setProduct([...product, newproduct])
        localStorage.setItem('products', JSON.stringify([...product, newproduct]))
        navigate('/')
        toast.success("Product Added Successfully")
    }
    else{
        toast.info("Please fill the fields")
        return
    }
}


    return (
        <>
            <div className='w-screen p-[5%] h-screen flex justify-center items-center'>
                <form action="" className='w-[80%] h-screen flex flex-col items-center rounded-md  p-5 gap-3'>
                    <div className='w-[70%] flex'><h1 className='text-2xl self-start text-center my-3 '>Add New Product</h1></div>
                    <input type="url"
                        placeholder='image url'
                        className='w-[70%] text-1xl px-5 font-semibold  text-zinc-600 py-2  rounded-md  outline-none bg-zinc-200'
                        value={image}
                        onChange={(e) => setImage(e.target.value)}
                    />
                    <input type="text"
                        placeholder='title'
                        className='w-[70%] text-1xl px-5 font-semibold  text-zinc-600 py-2  rounded-md  bg-zinc-200 outline-none'
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                    <div className='w-[70%] flex  justify-between'>

                        <input type="text"
                            placeholder='category'
                            className='w-[45%] text-1xl px-5 font-semibold  text-zinc-600 py-2  rounded-md  bg-zinc-200 outline-none'
                            onChange={(e) => setCategory(e.target.value)}
                            value={category}
                        />
                        <input type="number"
                            placeholder='price'
                            className='w-[45%] text-1xl px-5 font-semibold  text-zinc-600 py-2  rounded-md bg-zinc-200 outline-none'
                            onChange={(e) => setPrice(e.target.value)}
                            value={price}
                        />
                    </div>
                    <textarea name="" id="" cols="30" rows="5" className='w-[70%] text-1xl px-5 font-semibold  text-zinc-600 py-2  rounded-md bg-zinc-200 outline-none' placeholder='product description' onChange={(e) => setDescription(e.target.value)} value={description}></textarea>

                <div className='w-[70%] mt-5'><button type="submit" onClick={handleSubmit} className='self-start rounded-md border border-blue-300 py-2 px-4 text-blue-600'>Add new product</button></div>
                </form>
            </div>
        </>
    )
}

export default Create