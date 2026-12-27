
import { GoArrowRight } from "react-icons/go";
import { LuChevronsUpDown } from "react-icons/lu";

function SearchBus() {

    const stops = [
        { name: "Dindayal", time: "9:13", arrival: "9:10", status: "completed" },
        { name: "Chungi", time: "9:31", arrival: "9:28", status: "completed" },
        { name: "Shree-Ram", time: "9:35", arrival: "9:35", status: "completed" },
        { name: "Mother-Teresa", time: "9:39", arrival: "9:39", status: "upcoming" },
    ];

    return (
        <div className="bg-black text-white p-4 sm:p-6 lg:p-10 border-white">

            <div>

                <div>
                    <form className="flex flex-col sm:flex-row gap-3 sm:gap-4 lg:gap-8" action="">

                        <input
                            className="bg-zinc-800/80 text-white rounded-2xl px-5 sm:px-8 lg:px-10 w-full sm:flex-1 min-w-0 py-4 sm:py-5 lg:py-6 mt-1"
                            placeholder="Bus Number"
                            required
                            type="text"
                            name=""
                            id=""
                        />

                        <button className="bg-gradient-to-br from-red-800 via-red-950 to-black text-white font-bold rounded-2xl px-8 sm:px-8 lg:px-15 py-4 sm:py-5 lg:py-6 sm:shrink-0">
                            TrackBus
                        </button>

                    </form>
                </div>


                <div className="m-2 sm:m-4 border rounded-2xl shadow-2xl shadow-zinc-700/60 border-zinc-700 text-white p-4 sm:p-6 mt-10 sm:mt-16 lg:mt-20">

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



                <div className="mt-12 sm:mt-16 lg:mt-20 mx-0 sm:mx-4 text-white">

                    {/* Heading */}
                    <div className="ml-2 flex items-center gap-2 font-extrabold text-lg sm:text-xl">
                        <LuChevronsUpDown />
                        <h1>Journey Timeline</h1>
                    </div>

                    {/* Timeline Card */}
                    <div className="mt-4 rounded-2xl border border-zinc-700 shadow-2xl shadow-zinc-700/30 px-3 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">

                        <div className="space-y-0">

                            {stops.map((stop, index) => {
                                const completed = stop.status === "completed";

                                return (
                                    <div
                                        key={stop.name}
                                        className="flex gap-3 sm:gap-5 min-h-28 last:min-h-0"
                                    >

                                        {/* Timeline Line + Dot */}
                                        <div className="w-5 shrink-0 flex flex-col items-center">

                                            {/* Dot */}
                                            <div className={`w-4 h-4 shrink-0 rounded-full border-[3px] border-black z-10
                                                ${completed ? "bg-red-500" : "bg-zinc-600"}
                                            `} />

                                            {/* Connecting Line */}
                                            {index !== stops.length - 1 && (
                                                <div className={`w-1 flex-1 min-h-0 rounded-full
                                                    ${completed && stops[index + 1].status === "completed"
                                                        ? "bg-red-500"
                                                        : completed
                                                            ? "bg-red-500"
                                                            : "bg-zinc-700"
                                                    }
                                                `} />
                                            )}

                                        </div>

                                        {/* Stop Details */}
                                        <div className="flex flex-1 justify-between gap-2 pb-8 min-w-0">

                                            <div className="min-w-0">
                                                <h2 className={`font-semibold text-sm sm:text-base break-words
                                                    ${completed ? "text-red-400" : "text-white"}
                                                `}>
                                                    {stop.name}
                                                </h2>

                                                <p className="text-zinc-400 text-xs sm:text-sm mt-1">
                                                    {stop.time}
                                                </p>
                                            </div>

                                            {/* Arrival */}
                                            <div className="text-right shrink-0">
                                                <h2 className="text-sm sm:text-base">
                                                    Arrival
                                                </h2>

                                                <p className="text-zinc-400 text-xs sm:text-sm mt-1">
                                                    {stop.arrival}
                                                </p>
                                            </div>

                                        </div>

                                    </div>
                                );
                            })}

                        </div>
                    </div>
                </div>

            </div>

        </div>
    );
}

export default SearchBus;
