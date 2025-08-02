import React from 'react'
import Clock from './Clock'

function Nproject() {
  return (
    <>
    <div className='flex flex-col gap-3'>
    <div className='px-3 w-74 flex flex-col gap-4 h-40 hover:bg-gradient-to-br py-3 hover:from-green-900 hover:via-green-600 hover:to-green-500 hover:text-white rounded-2xl bg-white '>
            <div className='flex justify-between items-center'>
                <p className='text-xl font-semibold'>Pending Projects</p>
                <img src="tr.svg" className='bg-white p-1 w-7 rounded-full border hover:border-none' alt="" />
            </div>
            <h1 className='text-5xl font-semibold'>2</h1>
            <p className='text-green-400 text-xs'>Increased from last month</p>
        </div>
    <div className='bg-white rounded-2xl w-74 px-4 h-full space-y-2 py-2'>
        <div className='flex justify-between items-center'>
            <p className='text-xl font-semibold'>Projects</p>
            <button className="hover:bg-gradient-to-br hover:from-green-900 hover:via-green-600 hover:to-green-500 hover:text-white text-green-800 border-2 border-green-600 hover:border-none h-8 flex items-center justify-center rounded-4xl px-5">+ New</button>
        </div>
        <div className='flex gap-5 items-center'>
            <img src="https://media.istockphoto.com/id/1341104538/vector/project-management-vector-icon-filled-flat-sign-for-mobile-concept-and-web-design-hub-and.jpg?s=612x612&w=0&k=20&c=qI7U2nlmDgv1zV1E2G4lnA6WN8tx9UvHUuSPoDvU_m4=" alt="" className=' w-7' />
            <div>
                <p className='font-semibold'>Develop API Endpoints</p>
                <p className='text-xs font-semibold text-gray-400'>Due date: Nov 26.2024</p>
            </div>
        </div>
        <div className='flex gap-5 items-center'>
            <img src="https://images-platform.99static.com/C-8nKmLJqNRwOq9wsT2bkWY4FMo=/100x0:700x600/600x600/99designs-work-samples/work-sample-designs/3733143/99d78ae1-e9a7-4811-a789-45d6ce872761" alt="" className=' w-7' />
            <div>
                <p className='font-semibold'>Develop API Endpoints</p>
                <p className='text-xs font-semibold text-gray-400'>Due date: Nov 26.2024</p>
            </div>
        </div>
        <div className='flex gap-5 items-center'>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSv9tF1KdUR7rAEN4QwdIrB-4qGqSNBYK-pYQ&s" alt="" className=' w-7' />
            <div>
                <p className='font-semibold'>Develop API Endpoints</p>
                <p className='text-xs font-semibold text-gray-400'>Due date: Nov 26.2024</p>
            </div>
        </div>
        <div className='flex gap-5 items-center'>
            <img src="https://i.pinimg.com/736x/c6/b5/7b/c6b57b25240ee6976b707ee0bf351681.jpg" alt="" className=' w-7' />
            <div>
                <p className='font-semibold'>Develop API Endpoints</p>
                <p className='text-xs font-semibold text-gray-400'>Due date: Nov 26.2024</p>
            </div>
        </div>
        <div className='flex gap-5 items-center'>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtJOd-bJIUys3dS0svMY_1bGyFizHwIyn_kQ&s" alt="" className=' w-7' />
            <div>
                <p className='font-semibold'>Develop API Endpoints</p>
                <p className='text-xs font-semibold text-gray-400'>Due date: Nov 26.2024</p>
            </div>
        </div>
    </div>
    <Clock/>
    </div>
    </>
  )
}

export default Nproject