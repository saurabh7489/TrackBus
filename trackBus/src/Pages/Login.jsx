import React from 'react'

function Login() {
  return (
   <div>


 <div className='bg-black h-screen flex justify-center items-center '>


        <div className='bg-gradient-to-br from-red-600 via-red-950 to-black px-15 py-10 rounded-2xl'>

            <div className='flex flex-col justify-center text-center items-center '>
                <div className='pb-6 text-3xl'>
                <h1 className='text-white font-extrabold'>Login</h1></div>
                <div>
                <form className='gap-8 flex flex-col items-center justify-center p-4 ' action="">
                <input className='bg-black text-white border-0  rounded-2xl px-10 py-4' placeholder='email' required type="email" name="" id="" />
                <input className='bg-black text-white border-0 rounded-2xl px-10 py-4' placeholder='password' required type="password" name="" id="" />
                <button className='font-bold bg-white text-red-500 border-0 rounded-2xl px-10 py-4 hover:bg-zinc-100 hover:text-red-900' >Login</button>
                </form>
                </div>
                <div className='text-white font-light mt-4 cursor-pointer '>
                <span>Register  |  Forget Password?</span>

                </div>

            </div>


        </div>



    </div>



         <div className='bg-black h-screen flex justify-center items-center hidden '>


        <div className='bg-gradient-to-br from-red-600 via-red-950 to-black px-15 py-10 rounded-2xl'>

            <div className='flex flex-col justify-center text-center items-center '>
                <div className='pb-6 text-3xl'>
                <h1 className='text-white font-extrabold'>Register</h1></div>
                <div>
                <form className='gap-8 flex flex-col items-center justify-center p-4 ' action="">
                    <input className='bg-black text-white border-0  rounded-2xl px-10 py-4' placeholder='Full name' required type="text" name="" id="" />
                    <input className='bg-black text-white border-0  rounded-2xl px-10 py-4' placeholder='enrollment no.' required type="text" name="" id="" />
                <input className='bg-black text-white border-0  rounded-2xl px-10 py-4' placeholder='email' required type="email" name="" id="" />
                <input className='bg-black text-white border-0 rounded-2xl px-10 py-4' placeholder='password' required type="password" name="" id="" />
                  <input className='bg-black text-white border-0 rounded-2xl px-10 py-4' placeholder='confirm password' required type="password" name="" id="" />
                <button className='font-bold bg-white text-red-500 border-0 rounded-2xl px-10 py-4 hover:bg-zinc-100 hover:text-red-900' >Register</button>
                </form>
                </div>
               

            </div>


        </div>



    </div>







         <div className='bg-black h-screen flex justify-center items-center hidden '>


        <div className='bg-gradient-to-br from-red-600 via-red-950 to-black px-15 py-10 rounded-2xl'>

            <div className='flex flex-col justify-center text-center items-center '>
                <div className='pb-6 text-3xl'>
                <h1 className='text-white font-extrabold'>Password reset</h1></div>
                <div>
                <form className='gap-8 flex flex-col items-center justify-center p-4 ' action="">
                   
                <input className='bg-black text-white border-0  rounded-2xl px-10 py-4' placeholder='email' required type="email" name="" id="" />
                
                <button className='font-bold bg-white text-red-500 border-0 rounded-2xl px-10 py-4 hover:bg-zinc-100 hover:text-red-900' >Send</button>
                </form>
                </div>
               

            </div>


        </div>



    </div>





   </div>
  )
}

export default Login