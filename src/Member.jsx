import React from 'react'

function Member() {
  return (
    <>
    <div className='bg-white rounded-2xl w-117 px-4 space-y-2 py-4'>
        <div className='flex justify-between items-center'>
            <p className='text-xl font-semibold'>Team Collaboration</p>
            <button className="hover:bg-gradient-to-br hover:from-green-900 hover:via-green-600 hover:to-green-500 hover:text-white text-green-800 border-2 border-green-600 hover:border-none h-8 flex items-center justify-center rounded-4xl px-5">+ Add Member</button>
        </div>
        <div className='flex gap-5 items-center'>
            <img src="https://uxwing.com/wp-content/themes/uxwing/download/peoples-avatars/person-profile-icon.png" alt="" className=' w-7' />
            <div>
                <p className='font-semibold'>Alexandra Deff</p>
                <div className='flex gap-20 items-center'>
                <p className='text-xs font-semibold text-gray-400'>Working on: <span className='text-black'>Github Projects Responsitory</span></p>
                <div className='border border-green-500 bg-green-200 text-xs text-green-500 px-1'>Completed</div>
                </div>
            </div>
        </div>
        <div className='flex gap-5 items-center'>
            <img src="https://icon-library.com/images/person-icon-silhouette/person-icon-silhouette-28.jpg" alt="" className=' w-7' />
            <div>
                <p className='font-semibold'>Alexandra Deff</p>
                <div className='flex gap-20 items-center'>
                <p className='text-xs font-semibold text-gray-400'>Working on: <span className='text-black'>Github Projects Responsitory</span></p>
                <div className='border border-green-500 bg-green-200 text-xs text-green-500 px-1'>Completed</div>
                </div>
            </div>
        </div>
        <div className='flex gap-5 items-center'>
            <img src="https://www.svgrepo.com/show/326743/person-outline.svg" alt="" className=' w-7' />
            <div>
                <p className='font-semibold'>Alexandra Deff</p>
                <div className='flex gap-20 items-center'>
                <p className='text-xs font-semibold text-gray-400'>Working on: <span className='text-black'>Github Projects Responsitory</span></p>
                <div className='border border-green-500 bg-green-200 text-xs text-green-500 px-1'>Completed</div>
                </div>
            </div>
        </div>
        <div className='flex gap-5 items-center'>
            <img src="https://www.svgrepo.com/show/506667/person.svg" alt="" className=' w-7' />
            <div>
                <p className='font-semibold'>Alexandra Deff</p>
                <div className='flex gap-20 items-center'>
                <p className='text-xs font-semibold text-gray-400'>Working on: <span className='text-black'>Github Projects Responsitory</span></p>
                <div className='border border-green-500 bg-green-200 text-xs text-green-500 px-1'>Completed</div>
                </div>
            </div>
        </div>
    </div>
    </>
  )
}

export default Member