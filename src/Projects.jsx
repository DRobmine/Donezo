import React from 'react'

function Projects() {
  return (
    <>
    <div className='flex justify-center items-center gap-3 pt-4'>
        <div className='px-3 w-74 flex flex-col gap-4 h-40 hover:bg-gradient-to-br py-3 hover:from-green-900 hover:via-green-600 hover:to-green-500 hover:text-white rounded-2xl bg-white '>
            <div className='flex justify-between items-center'>
                <p className='text-xl font-semibold'>Total Projects</p>
                <img src="tr.svg" className='bg-white p-1 w-7 rounded-full border hover:border-none' alt="" />
            </div>
            <h1 className='text-5xl font-semibold'>24</h1>
            <p className='text-green-400 text-xs'>Increased from last month</p>
        </div>
        <div className='px-3 w-74 flex flex-col gap-4 h-40 hover:bg-gradient-to-br py-3 hover:from-green-900 hover:via-green-600 hover:to-green-500 hover:text-white rounded-2xl bg-white '>
            <div className='flex justify-between items-center'>
                <p className='text-xl font-semibold'>Ended Projects</p>
                <img src="tr.svg" className='bg-white p-1 w-7 rounded-full border hover:border-none' alt="" />
            </div>
            <h1 className='text-5xl font-semibold'>10</h1>
            <p className='text-green-400 text-xs'>Increased from last month</p>
        </div>
        <div className='px-3 w-74 flex flex-col gap-4 h-40 hover:bg-gradient-to-br py-3 hover:from-green-900 hover:via-green-600 hover:to-green-500 hover:text-white rounded-2xl bg-white '>
            <div className='flex justify-between items-center'>
                <p className='text-xl font-semibold'>Running Projects</p>
                <img src="tr.svg" className='bg-white p-1 w-7 rounded-full border hover:border-none' alt="" />
            </div>
            <h1 className='text-5xl font-semibold'>12</h1>
            <p className='text-green-400 text-xs'>Increased from last month</p>
        </div>
    </div>
    </>
  )
}

export default Projects