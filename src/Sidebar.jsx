import React, { useState } from 'react'

function Sidebar() {
      const [hover, setHover] = useState({})

  const handleMouseEnter = (key) => {
    setHover((prev) => ({ ...prev, [key]: true }))
  }

  const handleMouseLeave = (key) => {
    setHover((prev) => ({ ...prev, [key]: false }))
  }
  return (
    <>
    <div className='bg-gray-200  fixed w-55 flex flex-col rounded-3xl gap-8 pt-3 top-5 items-center'>
        <div className='flex items-center gap-3 justify-center'>
            <img src="/logo.png" alt="" className=' w-15' />
            <p className='text-2xl font-semibold'>Donezo</p>
        </div>
        <div className='space-y-10'>
        <div className=' space-y-3'>
            <p className='text-[12px] text-gray-400'>MENU</p>
            <button onMouseEnter={() => handleMouseEnter('i1')} onMouseLeave={() => handleMouseLeave('i1')} className='flex justify-center items-center gap-3'><div className='flex gap-2'><div className={hover.i1 ? 'w-2 h-7 rounded-r-2xl bg-green-700' : 'hidden'}></div><img src={hover.i1 ? 'dashboard-green.svg' : '/dashboard.svg'} alt="" /></div>Dashboard</button>
            <button onMouseEnter={() => handleMouseEnter('i2')} onMouseLeave={() => handleMouseLeave('i2')} className='flex justify-center items-center gap-3'><div className='flex gap-2'><div className={hover.i2 ? 'w-2 h-7 rounded-r-2xl bg-green-700' : 'hidden'}></div><img src={hover.i2 ? '/task-green.svg' : '/tasks.svg'} alt="" /></div>Tasks</button>
            <button onMouseEnter={() => handleMouseEnter('i3')} onMouseLeave={() => handleMouseLeave('i3')} className='flex justify-center items-center gap-3'><div className='flex gap-2'><div className={hover.i3 ? 'w-2 h-7 rounded-r-2xl bg-green-700' : 'hidden'}></div><img src={hover.i3 ? '/calendar-green.svg' : '/calendar.svg'} alt="" /></div>Calendar</button>
            <button onMouseEnter={() => handleMouseEnter('i4')} onMouseLeave={() => handleMouseLeave('i4')} className='flex justify-center items-center gap-3'><div className='flex gap-2'><div className={hover.i4 ? 'w-2 h-7 rounded-r-2xl bg-green-700' : 'hidden'}></div><img src={hover.i4 ? '/a-green.svg' : 'a.svg'} alt="" /></div>Analytics</button>
            <button onMouseEnter={() => handleMouseEnter('i5')} onMouseLeave={() => handleMouseLeave('i5')} className='flex justify-center items-center gap-3'><div className='flex gap-2'><div className={hover.i5 ? 'w-2 h-7 rounded-r-2xl bg-green-700' : 'hidden'}></div><img src={hover.i5 ? '/team-green.svg' : '/team.svg'} alt="" /></div>Team</button>
        </div>
        <div className=' space-y-3'>
            <p className='text-[12px] text-gray-400'>GENERAL</p>
            <button onMouseEnter={() => handleMouseEnter('i6')} onMouseLeave={() => handleMouseLeave('i6')} className='flex justify-center items-center gap-3'><div className='flex gap-2'><div className={hover.i6 ? 'w-2 h-7 rounded-r-2xl bg-green-700' : 'hidden'}></div><img src={hover.i6 ? '/settings-green.svg' : '/settings.svg'} alt="" /></div>Settings</button>
            <button onMouseEnter={() => handleMouseEnter('i7')} onMouseLeave={() => handleMouseLeave('i7')} className='flex justify-center items-center gap-3'><div className='flex gap-2'><div className={hover.i7 ? 'w-2 h-7 rounded-r-2xl bg-green-700' : 'hidden'}></div><img src={hover.i7 ? '/help-green.svg' : '/help.svg'} alt="" /></div>Help</button>
            <button onMouseEnter={() => handleMouseEnter('i8')} onMouseLeave={() => handleMouseLeave('i8')} className='flex justify-center items-center gap-3'><div className='flex gap-2'><div className={hover.i8 ? 'w-2 h-7 rounded-r-2xl bg-green-700' : 'hidden'}></div><img src={hover.i8 ? '/logout-green.svg' : '/logout.svg'} alt="" /></div>Logout</button>
        </div>
        </div>
        <div className='bg-[url("/photo.png")] w-45 h-40 rounded-2xl flex flex-col items-center gap-5 justify-end pb-5 mb-5'>
        <div>
        <p className='text-white text-lg w-30 ml-[-30px]'>Download our Mobile App</p>
        <p className='text-white text-xs ml-[-30px]'>Get easy in another way</p>
        </div>
        <button className='text-white font-semibold rounded-2xl bg-green-800 w-40 h-7'>Downlad</button>
        </div>
    </div>
    </>
  )
}

export default Sidebar