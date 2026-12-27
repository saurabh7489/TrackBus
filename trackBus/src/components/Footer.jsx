import React from "react"
function Footer() {
  return (

    <div className="bg-gradient-to-br from-red-800 via-stone-950 to-black border-t-1 border-zinc-600 text-zinc-200 p-4 pl-10 pr-10">

    <div className=" flex flex-row justify-between items-center pb-30 ">

      <div className="">
        <h1 className="font-extrabold">TrackBus</h1>
        <p className="font-extralight mt-2">
          Track live train status, find trains between stations, and get real-time <br /> updates for Indian Railways. Fast, reliable, and completely free.
        </p>
      </div>

      <div>
        <h1 className="font-extrabold">Bus info</h1>
        
        <ul className="font-extralight mt-2">
          
          <li> <p>attached pdf</p>
          </li>
          </ul>
       
      </div>

      <div className="">
        <h1 className="font-extrabold">Legal</h1>
        <ul className="font-extralight mt-2">
          <li>PrivacyPolicy</li>
        <li>Team of service</li>
        <li>support</li></ul>
      </div>
        
    </div>

      <hr />

    <div className="pt-8 pb-20 ">
      <h1>Copyright (c) 2026 track-bus-mu.vercel.app All rights reserved.</h1>
    </div>



    </div>
  )
}

export default Footer