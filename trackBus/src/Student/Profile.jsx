import { GoArrowRight } from "react-icons/go";
import { FaToggleOn } from "react-icons/fa6";
import { FaBell } from "react-icons/fa6";
import React from "react"
function Profile() {
  return (
<div className="bg-black text-white">

    
        <div>
            <h1 className="flex justify-center items-center  p-4 pt-8 text-2xl font-extrabold">Profile</h1>
        </div>

        <div className="m-2 sm:m-4 border rounded-2xl shadow-2xl flex justify-center items-center shadow-zinc-700/60 border-zinc-700 text-white p-4 sm:p-6 mt-10 sm:mt-16 lg:mt-20">


             <div className="flex flex-col justify-center items-center">
    
                      
                    <div className="rounded-full h-30 w-30 bg-gradient-to-br from-red-800 via-red-950 to-black flex justify-center items-center  ">
                        <span>image</span> 
                     </div>

                    <div className="flex justify-center items-center flex-col pt-4">
                        <h1>Sarah Johnson</h1>
                        <span>sarah.johnson@email.com</span>
                    </div> 
            </div>             
    
        </div>


    <div className="mt-10 sm:mt-16 lg:mt-20">

            <div className=" m-2 sm:m-4 sm:ml-8 font-extrabold text-lg ">
                 <h1>Your Bus</h1>
            </div>



            <div className="m-2 sm:m-4 border rounded-2xl shadow-2xl shadow-zinc-700/60 border-zinc-700 text-white p-4 sm:p-6 ">


      

                    <div className="font-extrabold mb-6 text-lg sm:text-xl text-yellow-300">
                        <h1>MP20CA1999</h1>
                    </div>


                    <div className="flex justify-between items-center gap-2 sm:gap-4">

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






    <div>

        <div className=" m-2 sm:m-4 sm:ml-8 font-extrabold text-lg ">
            <h1>
                Notification
            </h1>
        </div>

        <div className=" m-2 sm:m-4 sm:ml-8 p-8">
            <ul>
                <div className="flex justify-between items-center border rounded-2xl px-4 py-2  ">
                    <FaBell />
                    <li><h1 className="font-bold">Bus arrive alert</h1></li>
                    <FaToggleOn className="text-4xl" />
                </div>
                <div className="flex justify-between items-center border rounded-2xl px-4 py-2 mt-7">   
                    <FaBell />
                    <li><h1 className="font-bold">Delay Notification</h1></li>
                    <FaToggleOn className="text-4xl" />
                </div> 
            </ul>
        </div>



    </div>



        <div>
            <div className=" m-2 sm:m-4 sm:ml-8 font-extrabold text-lg ">
                <h1>
                     Appearence
                </h1>
             </div>

        </div>



        <div className="sm:pb-15  sm:p-4 sm:ml-8 p-8">
            <ul>
                <div className="flex justify-between items-center border rounded-2xl px-4 py-2  ">
                    <FaBell />
                    <li><h1 className="font-bold">Dark Mode</h1></li>
                    <FaToggleOn className="text-4xl" />
                </div>
                
            </ul>
        </div>




    
</div>
  )
}

export default Profile