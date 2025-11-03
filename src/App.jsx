import React from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import Home from './Components/Home'
import Detail from './Components/Detail'
import Create from './Components/Create';
import Edit from './Components/Edit';

function App() {
  const {search, pathname} = useLocation();
  return (
    <>
      <div className='w-screen h-screen flex'>
        {(search.length>0 || pathname != '/') && (<Link to='/' className='text-sm bg-red-300 text-white font-bold px-3 py-1 rounded-lg shadow-md hover:shadow-lg hover:scale-105 absolute left-[16%] top-[1%]'>Home</Link>)}
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/create' element={<Create />} />
          <Route path='/detail/:id' element={<Detail />} />
          <Route path='/edit/:id' element={<Edit />} />
        </Routes>
      </div>
    </>
  )
}

export default App