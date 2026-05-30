import Sidebar from "./Sidebar"

import Navbar from "./Navbar"
import Footer from "./Footer"


function Layout({children}){


return(

<div>


<Sidebar/>



<div className="content">


<Navbar/>


{children}
<Footer/>


</div>


</div>

)


}


export default Layout