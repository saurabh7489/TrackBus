
import { GoArrowRight } from "react-icons/go";
import { FaToggleOn } from "react-icons/fa6";
import { FaBell } from "react-icons/fa6";
import React from "react"

function DriverProfile() {
  return (
    <div className="bg-black text-white min-h-screen">

      <div>
        <h1 className="flex justify-center items-center p-4 pt-8 text-2xl font-extrabold">
          Profile
        </h1>
      </div>

      <div className="mx-3 sm:mx-6 lg:mx-10 border rounded-2xl shadow-2xl flex justify-center items-center shadow-zinc-700/60 border-zinc-700 text-white p-5 sm:p-8 mt-8 sm:mt-12 lg:mt-16">

        <div className="flex flex-col justify-center items-center">

          <div className="rounded-full h-24 w-24 sm:h-30 sm:w-30 bg-gradient-to-br from-red-800 via-red-950 to-black flex justify-center items-center">
            <span>image</span>
          </div>

          <div className="flex justify-center items-center flex-col pt-4 text-center">
            <h1>Sarah Johnson</h1>
            <span className="text-sm sm:text-base break-all">sarah.johnson@email.com</span>
          </div>

        </div>

      </div>

      <div className="mt-10 sm:mt-14 lg:mt-16">

        <div className="mx-3 sm:mx-6 lg:mx-10 font-extrabold text-lg">
          <h1>Your Bus</h1>
        </div>

        <div className="mx-3 sm:mx-6 lg:mx-10 border rounded-2xl shadow-2xl shadow-zinc-700/60 border-zinc-700 text-white p-4 sm:p-6">

          <div className="font-extrabold mb-6 text-lg sm:text-xl text-yellow-300">
            <h1>MP20CA1999</h1>
          </div>

          <div className="flex justify-between items-center gap-3 sm:gap-6">

            <div className="flex flex-col min-w-0">
              <h1 className="text-green-300 text-sm sm:text-base">Dindayal</h1>
              <span className="text-zinc-400 text-xs sm:text-sm">9:00</span>
            </div>

            <div className="text-2xl sm:text-3xl lg:text-4xl shrink-0">
              <GoArrowRight />
            </div>

            <div className="text-right min-w-0">
              <h1 className="text-red-300 text-sm sm:text-base">Global college</h1>
              <span className="text-zinc-400 text-xs sm:text-sm">10:00</span>
            </div>

          </div>

        </div>

      </div>

      <div className="mt-10 sm:mt-14">

        <div className="mx-3 sm:mx-6 lg:mx-10 font-extrabold text-lg">
          <h1>
            Notification
          </h1>
        </div>

        <div className="mx-3 sm:mx-6 lg:mx-10 p-2 sm:p-4">

          <ul>
            <div className="flex justify-between items-center gap-3 border rounded-2xl px-4 py-3">
              <FaBell className="shrink-0" />
              <li className="flex-1 min-w-0">
                <h1 className="font-bold text-sm sm:text-base">Bus arrive alert</h1>
              </li>
              <FaToggleOn className="text-4xl shrink-0" />
            </div>

            <div className="flex justify-between items-center gap-3 border rounded-2xl px-4 py-3 mt-5">
              <FaBell className="shrink-0" />
              <li className="flex-1 min-w-0">
                <h1 className="font-bold text-sm sm:text-base">Delay Notification</h1>
              </li>
              <FaToggleOn className="text-4xl shrink-0" />
            </div>
          </ul>

        </div>

      </div>

      <div className="mt-6">

        <div className="mx-3 sm:mx-6 lg:mx-10 font-extrabold text-lg">
          <h1>
            Appearence
          </h1>
        </div>

      </div>

      <div className="mx-3 sm:mx-6 lg:mx-10 pb-10 sm:pb-15 p-2 sm:p-4">

        <ul>
          <div className="flex justify-between items-center gap-3 border rounded-2xl px-4 py-3">
            <FaBell className="shrink-0" />
            <li className="flex-1 min-w-0">
              <h1 className="font-bold text-sm sm:text-base">Dark Mode</h1>
            </li>
            <FaToggleOn className="text-4xl shrink-0" />
          </div>
        </ul>

      </div>

    </div>
  )
}

export default DriverProfile
