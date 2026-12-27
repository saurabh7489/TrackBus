
import React from 'react'
import { LuArrowDownUp } from "react-icons/lu";

function Home() {
  return (
    <div className="p-4 sm:p-6 lg:p-10 bg-black min-h-screen">
        <div className="text-white pt-4">

            <div>
                <h1 className="text-xl sm:text-2xl font-extrabold pl-2 sm:pl-7 pb-2">
                    where is my Bus
                </h1>
            </div>

            <div className="m-2 sm:m-4 flex justify-center items-center border rounded-2xl shadow-2xl shadow-zinc-700/60 border-zinc-700 p-4 sm:p-6 lg:p-10">

                <form className="w-full flex flex-col md:flex-row justify-center items-stretch md:items-center gap-4 sm:gap-6 lg:gap-8" action="">

                    <div className="flex flex-col w-full md:flex-1 min-w-0">
                        <label className="font-bold ml-2" htmlFor="">
                            From
                        </label>

                        <input
                            className="bg-zinc-800/80 text-white rounded-2xl px-5 sm:px-8 lg:px-10 py-4 sm:py-5 lg:py-6 mt-1 w-full min-w-0"
                            placeholder="from"
                            type="text"
                        />
                    </div>

                    <div className="text-2xl md:text-4xl flex justify-center md:mt-7 shrink-0">
                        <LuArrowDownUp />
                    </div>

                    <div className="flex flex-col w-full md:flex-1 min-w-0">
                        <label className="font-bold ml-2" htmlFor="">
                            To
                        </label>

                        <input
                            className="bg-zinc-800/80 text-white rounded-2xl px-5 sm:px-8 lg:px-10 py-4 sm:py-5 lg:py-6 mt-1 w-full min-w-0"
                            placeholder="global college"
                            type="text"
                            name=""
                            id=""
                        />
                    </div>

                    <button className="bg-gradient-to-br from-red-800 via-red-950 to-black text-white font-bold rounded-2xl px-8 sm:px-10 lg:px-15 py-4 sm:py-5 lg:py-6 mt-2 md:mt-7 w-full md:w-auto shrink-0">
                        Search
                    </button>

                </form>
            </div>
        </div>


        {/* Bus Cards */}

        <div className="m-2 sm:m-4 flex flex-wrap justify-between sm:justify-evenly items-center gap-3 border rounded-2xl shadow-2xl shadow-zinc-700/60 border-zinc-700 text-white p-4 sm:p-6 lg:p-10 mt-10 sm:mt-14 lg:mt-20">

            <h1 className="text-green-300 text-sm sm:text-base">MP20CA2283</h1>
            <span className="text-red-300 text-sm sm:text-base">9:30</span>
            <span className="text-sm sm:text-base">Buss no. 07</span>

        </div>


        <div className="m-2 sm:m-4 flex flex-wrap justify-between sm:justify-evenly items-center gap-3 border rounded-2xl shadow-2xl shadow-zinc-700/60 border-zinc-700 text-white p-4 sm:p-6 lg:p-10 mt-4 sm:mt-6">

            <h1 className="text-green-300 text-sm sm:text-base">MP20CB1869</h1>
            <span className="text-red-300 text-sm sm:text-base">9:40</span>
            <span className="text-sm sm:text-base">Buss no. 06</span>

        </div>


        <div className="m-2 sm:m-4 flex flex-wrap justify-between sm:justify-evenly items-center gap-3 border rounded-2xl shadow-2xl shadow-zinc-700/60 border-zinc-700 text-white p-4 sm:p-6 lg:p-10 mt-4 sm:mt-6">

            <h1 className="text-green-300 text-sm sm:text-base">MP20CB1869</h1>
            <span className="text-red-300 text-sm sm:text-base">9:40</span>
            <span className="text-sm sm:text-base">Buss no. 21</span>

        </div>


        <div className="m-2 sm:m-4 flex flex-wrap justify-between sm:justify-evenly items-center gap-3 border rounded-2xl shadow-2xl shadow-zinc-700/60 border-zinc-700 text-white p-4 sm:p-6 lg:p-10 mt-4 sm:mt-6 mb-10">

            <h1 className="text-green-300 text-sm sm:text-base">MP20CB1869</h1>
            <span className="text-red-300 text-sm sm:text-base">9:40</span>
            <span className="text-sm sm:text-base">Buss no. 04</span>

        </div>

    </div>
  )
}

export default Home
