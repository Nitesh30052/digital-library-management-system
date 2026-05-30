import {useState} from "react"

import {useNavigate} from "react-router-dom"

import "./Login.css"


function Login(){


const [email,setEmail]=useState("")

const [password,setPassword]=useState("")


const navigate = useNavigate()



function loginHandler(e){


e.preventDefault()


if(email==="" || password===""){

alert("Enter all details")

return

}


localStorage.setItem(

"user",

JSON.stringify({

email:email

})

)


alert("Login Successful")


navigate("/")


}




return(


<div className="login-container">


<form

className="login-form"

onSubmit={loginHandler}

>


<h1>
Login
</h1>



<input

type="email"

placeholder="Enter Email"

value={email}

onChange={(e)=>setEmail(e.target.value)}

/>



<input

type="password"

placeholder="Enter Password"

value={password}

onChange={(e)=>setPassword(e.target.value)}

/>



<button>

Login

</button>



</form>


</div>

)


}


export default Login