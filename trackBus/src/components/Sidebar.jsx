import React from 'react'

function Sidebar() {
  return (
     <nav className='text-zinc-400 fixed bottom-4 left-1/2 -translate-x-1/2 z-50
                    w-[calc(100%-2rem)] max-w-md
                    rounded-2xl bg-zinc-300/20 backdrop-blur-md
                    shadow-lg p-3'>

      <div className='flex justify-around items-center font-bold'>
<h1>Home</h1>
<h1>search</h1>
<h1>profile</h1>

    

      </div>
    </nav>
  )
}

export default Sidebar