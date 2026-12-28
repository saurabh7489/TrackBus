
function ManageDrivers() {
  return (
    <div className="bg-black text-white min-h-screen w-full p-3 sm:p-6 lg:p-10">

      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">

        <div>
          <h1 className="font-bold text-2xl">
            Manage Drivers
          </h1>

          <span className="font-light">
            View and <span className="text-red-400">Manage</span> drivers
          </span>
        </div>

        <div className="font-bold border p-3 flex justify-center items-center gap-1 rounded-2xl bg-gradient-to-br from-red-800 via-red-950 to-black w-fit cursor-pointer">
          <span>+</span>
          <h1>
            Add Bus
          </h1>
        </div>

      </div>


      <div className="mt-8 sm:mt-10 w-full overflow-x-auto border border-zinc-700 rounded-2xl shadow-2xl shadow-zinc-700/30">

        <table className="w-full min-w-[550px] text-left border-collapse">

          <thead className="bg-zinc-900">
            <tr className="border-b border-zinc-700">

              <th className="px-4 sm:px-6 py-4 font-bold text-sm sm:text-base">
                Name
              </th>

              <th className="px-4 sm:px-6 py-4 font-bold text-sm sm:text-base">
                Contact
              </th>

              <th className="px-4 sm:px-6 py-4 font-bold text-sm sm:text-base">
                Assigned
              </th>

              <th className="px-4 sm:px-6 py-4 font-bold text-sm sm:text-base">
                Action
              </th>

            </tr>
          </thead>

          <tbody>

            <tr className="border-b border-zinc-800 hover:bg-zinc-900/70 transition-colors">

              <td className="px-4 sm:px-6 py-5">anshul</td>

              <td className="px-4 sm:px-6 py-5">7489626262</td>

              <td className="px-4 sm:px-6 py-5">
                <span className="text-green-400 font-semibold">
                  Bus 07
                </span>
              </td>

              <td className="px-4 sm:px-6 py-5">
                <button className="text-blue-400 hover:text-blue-300 font-semibold">
                  View
                </button>
              </td>

            </tr>


            <tr className="border-b border-zinc-800 hover:bg-zinc-900/70 transition-colors">

              <td className="px-4 sm:px-6 py-5">adi</td>

              <td className="px-4 sm:px-6 py-5">7489626262</td>

              <td className="px-4 sm:px-6 py-5">
                <span className="text-green-400 font-semibold">
                  Buss 02
                </span>
              </td>

              <td className="px-4 sm:px-6 py-5">
                <button className="text-blue-400 hover:text-blue-300 font-semibold">
                  View
                </button>
              </td>

            </tr>


            <tr className="border-b border-zinc-800 hover:bg-zinc-900/70 transition-colors">

              <td className="px-4 sm:px-6 py-5">suraj</td>

              <td className="px-4 sm:px-6 py-5">7489626262</td>

              <td className="px-4 sm:px-6 py-5">
                <span className="text-yellow-400 font-semibold">
                  Bus 01
                </span>
              </td>

              <td className="px-4 sm:px-6 py-5">
                <button className="text-blue-400 hover:text-blue-300 font-semibold">
                  View
                </button>
              </td>

            </tr>

          </tbody>

        </table>

      </div>

    </div>
  )
}

export default ManageDrivers
