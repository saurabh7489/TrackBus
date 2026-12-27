import React from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Login from './Pages/Login'
import Home from './Student/Home'
import Footer from './components/Footer'
import SearchBus from './Student/SearchBus'
import Register from './Pages/Register'
import ForgetPassword from './Pages/ForgetPassword'

function App() {
  return (
    <div> 

<div>
<Navbar/>
{/* <Home/> */}
<SearchBus/>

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