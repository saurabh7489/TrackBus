
import React from "react"
import BusInfo from "../assets/BusInfo";

function Footer() {
  return (
    <div className="bg-gradient-to-br from-red-800 via-stone-950 to-black border-t border-zinc-600 text-zinc-200 p-4 sm:px-6 lg:px-10">

      <div className="flex flex-col sm:flex-row justify-between gap-10 sm:gap-6 pb-16 sm:pb-30">

        <div className="sm:max-w-md">
          <h1 className="font-extrabold">TrackBus</h1>
          <p className="font-extralight mt-2 text-sm sm:text-base">
            Track live train status, find trains between stations, and get real-time
            <br className="hidden lg:block" /> updates for Indian Railways. Fast, reliable, and completely free.
          </p>
        </div>

        <div>
          <h1 className="font-extrabold">Bus info</h1>
          <ul className="font-extralight mt-2">
            <li>
                <a
      href={BusInfo}
      download="Bus-info.pdf" // Optional: sets the downloaded file's name
      className="hover:border-b-1 hover:border-white"
    >
      Download PDF
    </a>
            </li>
          </ul>
        </div>

        <div>
          <h1 className="font-extrabold">Legal</h1>
          <ul className="font-extralight mt-2 space-y-1">
            <li>PrivacyPolicy</li>
            <li>Team of service</li>
            <li>support</li>
          </ul>
        </div>

      </div>

      <hr className="border-zinc-600" />

      <div className="pt-6 sm:pt-8 pb-18 sm:pb-20 text-sm sm:text-base">
        <h1>
          Copyright (c) 2026 track-bus-mu.vercel.app All rights reserved.
        </h1>
      </div>

    </div>
  )
}

export default Footer
