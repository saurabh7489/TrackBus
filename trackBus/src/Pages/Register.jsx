
import React from 'react'

function Register() {
  return (

    <div className="bg-black min-h-screen flex justify-center items-center p-4">

      <div className="bg-gradient-to-br from-red-800 via-red-950 to-black w-full max-w-md px-5 sm:px-10 md:px-15 py-8 sm:py-10 rounded-2xl">

        <div className="flex flex-col justify-center text-center items-center">

          <div className="pb-6 text-2xl sm:text-3xl">
            <h1 className="text-white font-extrabold">Register</h1>
          </div>

          <div className="w-full">

            <form className="gap-5 sm:gap-6 md:gap-8 flex flex-col items-center justify-center p-2 sm:p-4" action="">

              <input
                className="bg-black text-white border-0 rounded-2xl px-5 sm:px-10 py-4 w-full outline-none"
                placeholder="Full name"
                required
                type="text"
                name=""
                id=""
              />

              <input
                className="bg-black text-white border-0 rounded-2xl px-5 sm:px-10 py-4 w-full outline-none"
                placeholder="enrollment no."
                required
                type="text"
                name=""
                id=""
              />

              <input
                className="bg-black text-white border-0 rounded-2xl px-5 sm:px-10 py-4 w-full outline-none"
                placeholder="email"
                required
                type="email"
                name=""
                id=""
              />

              <input
                className="bg-black text-white border-0 rounded-2xl px-5 sm:px-10 py-4 w-full outline-none"
                placeholder="password"
                required
                type="password"
                name=""
                id=""
              />

              <input
                className="bg-black text-white border-0 rounded-2xl px-5 sm:px-10 py-4 w-full outline-none"
                placeholder="confirm password"
                required
                type="password"
                name=""
                id=""
              />

              <button className="font-bold bg-white text-red-500 border-0 rounded-2xl px-10 py-4 hover:bg-zinc-100 hover:text-red-900 w-full sm:w-auto">
                Register
              </button>

            </form>

          </div>

        </div>

      </div>

    </div>

  )
}

export default Register
