import React, { useContext } from 'react'
import { ProductContext } from '../Utils/Context'
import { Link, Links } from 'react-router-dom'


function Nav() {
  const { product } = useContext(ProductContext)
 

  // let distinctCategories = product && product.reduce((acc, cv)=>[...acc, cv.category], [])

  let distinctCategories = []
  if (Array.isArray(product)) {
    distinctCategories = product.reduce((acc, cv) => {
      if (cv && cv.category) { // null ya undefined ko skip karo
        acc.push(cv.category)
      }
      return acc
    }, [])
  }
  distinctCategories = [...new Set(distinctCategories)]
  // console.log(distinctCategories)

  const color = ()=>{
    return `rgba(${(Math.random()*255).toFixed()},${(Math.random()*255).toFixed()},${(Math.random()*255).toFixed()},0.5)`
  }
  return (
    <>
        <nav className='w-[15%] h-full bg-zinc-100 flex flex-col p-4 items-center '>
          <Link to='/create' href="" className='rounded-md border border-blue-300 py-2 px-4 text-blue-600'>Add new product</Link>
          <hr className='m-2 w-[90%] opacity-10' />
          <h1 className='text-sm font-semibold w-[90%]'>Categories Filter</h1>
          <div className='mt-3 flex flex-col gap-3  w-[90%]'>
            {distinctCategories.map((items,index)=>{
              return (
                <Link key={index} to={`/?category=${items}`} className='flex items-center gap-1 text-sm'>
              <span style={{backgroundColor: color()}} className='rounded-full w-[13px] h-[13px] '></span>
              {items}
            </Link>
              )
            })}
          </div>
        </nav>
    </>
  )
}

export default Nav