import React from 'react'
import { RiNotification2Fill } from "react-icons/ri";

function Navbar() {
  return (
    <div className='text-white'>
        <div className='bg-gradient-to-br from-red-800 via-red-950 to-black p-4 text-white'>
        <div className=' p-4 flex items-center  justify-between'>
            <h1 className='font-extrabold'>TrackBus</h1>
            <h1 className='font-bold'>
                <RiNotification2Fill />
            </h1>
        </div>
        </div>
    </div>
  )
}

export default Navbar