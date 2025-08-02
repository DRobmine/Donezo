import './App.css'
import Home from './Home'
import Navbar from './Navbar'
import Sidebar from './Sidebar'

function App() {

  return (
    <>
    <div className='px-5 py-5 max-w-screen flex gap-3 items-center'>
      <Sidebar/>
      <div className='flex flex-col gap-2 pl-58'>
        <Navbar/>
        <Home/>
      </div>
    </div>
    </>
  )
}

export default App
