import React from 'react'

function Progress() {
  return (
    <>
    <div className=' bg-white rounded-2xl px-4 py-4 h-64 w-108'>
        <p className='font-semibold text-xl'>Project Progress</p>
        <div className='flex justify-center items-center pt-2'>
            <div className='flex flex-col items-center'>
        <h1 className='text-6xl font-semibold border-r-10 w-40 flex justify-center items-center h-30 rounded-full border-r-gray-700 border-b-white border-b-10 border-t-green-700 border-t-10 border-l-10 border-l-green-500'>41%</h1>
        <div className='text-green-600'>Project Ended</div>
            </div>
        </div>
        <div className='flex gap-3 items-center justify-center pt-8'>
            <div className='flex gap-2 items-center text-green-600 text-xs'><div className='rounded-full bg-green-600 w-4 h-4'></div>Completed</div>
            <div className='flex gap-2 items-center text-green-800 text-xs'><div className='rounded-full bg-green-800 w-4 h-4'></div>In Progress</div>
            <div className='flex gap-2 items-center text-gray-600 text-xs'><div className='rounded-full bg-gray-600 w-4 h-4'></div>Pending</div>
        </div>
    </div>
    </>
  )
}

export default Progress