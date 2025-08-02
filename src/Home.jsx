import React from 'react'
import Projects from './Projects'
import Analytics from './Analytics'
import Clock from './Clock'
import Nproject from './Nproject'
import Member from './Member'
import Progress from './Progress'

function Home() {
  return (
    <>
    <div className='bg-gray-200 w-315 h-148 py-3 rounded-2xl px-4 overflow-auto'>
        <div className='flex justify-between items-center'>
            <div>
                <h1 className='font-semibold text-3xl'>Dashboard</h1>
                <p className='text-gray-400'>Plan, prioritize and accomplish your tasks with ease.</p>
            </div>
            <div className='flex justify-center items-center gap-5'>
                <button className="hover:bg-gradient-to-br hover:from-green-900 hover:via-green-600 hover:to-green-500 hover:text-white text-green-800 border-2 border-green-600 hover:border-none h-10 text-lg rounded-4xl px-5">+ Add project</button>
                <button className="hover:bg-gradient-to-br hover:from-green-900 hover:via-green-600 hover:to-green-500 hover:text-white text-green-800 border-2 border-green-600 hover:border-none h-10 text-lg rounded-4xl px-5">Import Data</button>
            </div>
        </div>
        <div className='flex gap-3 items-center '>
            <div className='flex flex-wrap gap-3'>
                <Projects/>
                <Analytics/>
                <Member/>
                <Progress/>
            </div>
            <Nproject/>
        </div>
    </div>
    </>
  )
}

export default Home