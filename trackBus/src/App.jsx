import React from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Login from './Pages/Login'
import Home from './Student/Home'
import Footer from './components/Footer'
import SearchBus from './Student/SearchBus'
import Register from './Pages/Register'
import ForgetPassword from './Pages/ForgetPassword'
import Profile from './Student/Profile'
import DriverProfile from './Driver/DriverProfile'
import DriverHome from './Driver/DriverHome'
import DriverRoute from './Driver/DriverRoute'

function App() {
  return (
    <div> 

<div>
<Navbar/>
{/* <Home/> */}
{/* <SearchBus/> */}
{/* <Profile/> */}
{/* <DriverProfile/> */}
{/* <DriverHome/> */}
<DriverRoute/>

<Footer/>
<Sidebar/>
</div>



<div>

  {/* <ForgetPassword/> */}

{/* <Login/> */}

{/* <Register/> */}

</div>

    </div>
  )
}

export default App