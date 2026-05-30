import {BrowserRouter,Routes,Route} from "react-router-dom"

import Layout from "./components/Layout"

import Dashboard from "./pages/Dashboard"
import Books from "./pages/Books"
import AddBook from "./pages/AddBook"
import Students from "./pages/Students"
import Login from "./pages/Login"


function App(){

return(

<BrowserRouter>

<Layout>

<Routes>

<Route path="/" element={<Dashboard/>}/>

<Route path="/books" element={<Books/>}/>

<Route path="/add-book" element={<AddBook/>}/>

<Route path="/students" element={<Students/>}/>

<Route path="/login" element={<Login/>}/>


</Routes>

</Layout>


</BrowserRouter>

)

}


export default App