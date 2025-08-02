import React from 'react'

function Analytics() {
  return (
    <>
    <div className='flex justify-center items-center gap-3'>
        <div className='h-50 w-151 bg-white rounded-2xl py-4'>
            <h1 className='text-xl pl-4 font-semibold'>Project Analytics</h1>
            <div className='flex justify-around items-end'>
                <div className='flex flex-col items-center'>
                    <div className='bg-gray-500 h-22 w-15 rounded-4xl'></div>
                    <p className='text-gray-500'>S</p>
                </div>
                <div className='flex flex-col items-center'>
                    <div className='bg-green-600 h-23 w-15 rounded-4xl'></div>
                    <p className='text-gray-500'>M</p>
                </div>
                <div className='flex flex-col items-center'>
                    <div className='bg-green-500 h-20 w-15 rounded-4xl'></div>
                    <p className='text-gray-500'>T</p>
                </div>
                <div className='flex flex-col items-center'>
                    <div className='bg-green-700 h-25 w-15 rounded-4xl'></div>
                    <p className='text-gray-500'>W</p>
                </div>
                <div className='flex flex-col items-center'>
                    <div className='bg-gray-500 h-25 w-15 rounded-4xl'></div>
                    <p className='text-gray-500'>T</p>
                </div>
                <div className='flex flex-col items-center'>
                    <div className='bg-gray-500 h-20 w-15 rounded-4xl'></div>
                    <p className='text-gray-500'>F</p>
                </div>
                <div className='flex flex-col items-center'>
                    <div className='bg-gray-500 h-23 w-15 rounded-4xl'></div>
                    <p className='text-gray-500'>S</p>
                </div>
            </div>
        </div>
        <div className='w-74 h-50 bg-white rounded-2xl px-7 space-y-1 py-4'>
            <p className='text-xl font-semibold'>Reminders</p>
            <p className='text-2xl text-green-700'>Meeting with Arc Company</p>
            <p className='text-xs text-gray-500'>Time: 02.00 pm - 04.00 pm</p>
            <button className="hover:bg-gradient-to-br hover:from-green-900 hover:via-green-600 hover:to-green-500 hover:text-white text-green-800 border-2 border-green-600 hover:border-none h-10 text-xl w-full rounded-4xl px-5">Start Meeting</button>
        </div>
    </div>
    </>
  )
}

export default Analytics