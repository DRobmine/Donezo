import React, { useState } from 'react'

function Navbar() {
          const [hover, setHover] = useState({})
    
      const handleMouseEnter = (key) => {
        setHover((prev) => ({ ...prev, [key]: true }))
      }
    
      const handleMouseLeave = (key) => {
        setHover((prev) => ({ ...prev, [key]: false }))
      }
  return (
    <>
    <div className='bg-gray-200 h-20 flex px-5 items-center justify-between w-315 rounded-2xl'>
        <div className='bg-white h-15 w-80 rounded-4xl flex items-center px-4 justify-between'>
            <div className='flex items-center'>
                <img src="/search.svg" className='w-10' alt="" />
                <input type="search" placeholder='Search task'/>
            </div>
                <button className='bg-gray-300 w-8 h-5 flex gap-0.5 items-center justify-center rounded-md'><img src="/f.svg" className='w-3' alt="" />F</button>
        </div>
        <div className='flex justify-center items-center gap-2'>
            <img className="bg-white hover:bg-gray-300 rounded-full w-10 p-3 h-10" onMouseEnter={() => handleMouseEnter('i1')} onMouseLeave={() => handleMouseLeave('i1')} src={hover.i1 ? "/mail-green.svg" : "/mail.svg"} alt="" />
            <img className="bg-white hover:bg-gray-300 rounded-full w-10 p-3 h-10" onMouseEnter={() => handleMouseEnter('i2')} onMouseLeave={() => handleMouseLeave('i2')} src={hover.i2 ? "/notification-gren.svg" : "/notification.svg"} alt="" />
            <img className="bg-white hover:bg-gray-300 rounded-full w-10 p-1 h-10" src='https://cdn-icons-png.flaticon.com/256/9342/9342973.png' alt="" />
            <div>
                <p className='font-semibold'>Totok Michael</p>
                <p className='text-xs font-semibold text-gray-400'>tmichael20@gmail.com</p>
            </div>
        </div>
    </div>
    </>
  )
}

export default Navbar