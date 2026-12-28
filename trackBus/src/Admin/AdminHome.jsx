function AdminHome() {
  return (
<div  className="bg-black text-white min-h-screen w-full p-3 sm:p-6 lg:p-10">

    <div>
        <div className="flex justify-center items-center text-4xl font-extrabold">
            <h1>
                Admin
            </h1>
        </div>

        <div className="pt-20">
            <h1 className="font-bold text-2xl">
                Admin Dashbord
            </h1>
            <span className="font-light">
                Manage and <span className="text-red-400">moniter</span> your transport system
            </span>
        </div>
    </div>

    <div className="flex gap-8 pt-15">


        <div className="flex items-center border p-8 rounded-2xl">
            <div className="flex flex-col text-2xl font-bold pr-4">
                <h1>
                     total
                </h1>
                <h1>
                    Bus
                </h1>
            </div>
            <div className="flex flex-col text-2xl font-bold">
                <h1>
                    40
                </h1>
            </div>
        </div>

         <div className="flex items-center border p-8 rounded-2xl ">
            <div className="flex flex-col text-2xl font-bold pr-4">
                <h1>
                     total
                </h1>
                <h1>
                    Driver
                </h1>
            </div>
            <div className="flex flex-col text-2xl font-bold">
                <h1>
                    40
                </h1>
            </div>
        </div>



    </div>

    <div className="pt-15">

        <div>
            <h1 className="font-bold text-2xl pl-2">
                Recetly Activity
            </h1>
        </div>

        <div className="border mt-3 rounded-2xl h-50">

        </div>
    </div>

</div>
  )
}

export default AdminHome