import React, { useEffect, useState } from 'react'

function Clock() {
  const [time, setTime] = useState('')

  useEffect(() => {
    const updateTime = () => {
      const date = new Date()
      const hours = date.getHours().toString().padStart(2, '0')
      const minutes = date.getMinutes().toString().padStart(2, '0')
      const seconds = date.getSeconds().toString().padStart(2, '0')
      setTime(`${hours}:${minutes}:${seconds}`)
    }

    updateTime()
    const interval = setInterval(updateTime, 1000)

    return () => clearInterval(interval) // cleanup
  }, [])

  return (
    <div className='w-74 h-40 rounded-2xl text-white bg-[url("/photo.png")] px-4 py-3'>
        <h1 className='text-xl font-semibold'>Time Tracker</h1>
        <div className='flex justify-center items-center flex-col gap-3'>
    <h1 id="header" className="text-4xl font-bold">
      {time}
    </h1>
    <div className='flex justify-center items-center gap-3'>
        <img src="/pause.svg" className='bg-white w-10 h-10 p-1 rounded-full' alt="" />
        <div className='bg-red-600 rounded-full flex justify-center items-center w-10 h-10'><div className='bg-white w-4 h-4'></div></div>
    </div>
    </div>
    </div>
  )
}

export default Clock
