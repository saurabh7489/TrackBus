import React from 'react'
import { LuArrowDownUp } from "react-icons/lu";

function Home() {
  return (
    <div className="p-10  bg-black ">
        <div className=" text-white pt-4  ">

            <div className="">
            <h1 className="text-2xl font-extrabold pl-7 pb-2 ">where is my Bus</h1>
            </div>


            <div className="m-4 flex  justify-center items-center border-1 rounded-2xl shadow-2xl shadow-zinc-700/60 border-zinc-700 p-10">

            <form className="flex flex-col md:flex-row justify-center items-center  gap-8 items-center" action="">

                <div className="flex flex-col">
<label className="font-bold ml-2"  htmlFor=""> From </label>
            <input className="bg-zinc-800/80 text-white rounded-2xl px-20 py-6 mt-1" placeholder="from" type="text" />

            </div>


            <div className='text-2xl md:text-4xl md:mt-7'>
            <LuArrowDownUp />
            </div>


            <div className="flex flex-col">
                <label className="font-bold ml-2" htmlFor="">To</label>
                <input className="bg-zinc-800/80 text-white rounded-2xl px-20 py-6 mt-1 " placeholder="global college"  type="text" name="" id="" />
            </div>

            <button className="bg-gradient-to-br from-red-600 via-red-950 to-black text-white font-bold rounded-2xl px-15 py-6 mt-8">Search</button>
            </form>
            </div>
        </div>


         <div className="m-4 flex justify-evenly items-center border-1 rounded-2xl shadow-2xl shadow-zinc-700/60 border-zinc-700 text-white p-10 mt-20">
         <h1 className='text-green-300'>MP20CA2283</h1>
         <span className='text-red-300' >9:30</span>
         <span>Buss no. 07</span>
         </div>
          <div className="m-4 flex justify-evenly items-center border-1 rounded-2xl shadow-2xl shadow-zinc-700/60 border-zinc-700 text-white p-10 mt-10">
          <h1 className='text-green-300' >MP20CB1869</h1>
          <span className='text-red-300'>9:40</span>
          <span>Buss no. 06</span>
          </div>
           <div className="m-4 flex justify-evenly items-center border-1 rounded-2xl shadow-2xl shadow-zinc-700/60 border-zinc-700 text-white p-10 mt-10">
            <h1 className='text-green-300' >MP20CB1869</h1>
          <span className='text-red-300'>9:40</span>
          <span>Buss no. 21</span>
           </div>

             <div className="m-4 flex justify-evenly items-center border-1 rounded-2xl shadow-2xl shadow-zinc-700/60 border-zinc-700 text-white p-10 mt-10 mb-15">
          <h1 className='text-green-300' >MP20CB1869</h1>
          <span className='text-red-300'>9:40</span>
          <span>Buss no. 04</span>
          </div>


    </div>
  )
}

export default Home