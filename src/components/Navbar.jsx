import {useNavigate} from "react-router-dom"

import "./Navbar.css"


function Navbar(){


const navigate = useNavigate()


const user = JSON.parse(
localStorage.getItem("user")
)



function logout(){

localStorage.removeItem("user")

navigate("/login")

}



return(

<div className="navbar">


<h2>
Library Dashboard
</h2>



<div className="nav-user">


<p>

{
user 
? user.email
: "Guest User"

}

</p>



<button onClick={logout}>

Logout

</button>


</div>


</div>


)

}


export default Navbar