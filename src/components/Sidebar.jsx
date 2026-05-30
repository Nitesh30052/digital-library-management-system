import {Link} from "react-router-dom"
import "./Sidebar.css"


function Sidebar(){

return(

<div className="sidebar">

<h2 className="logo">
📚 BookNest
</h2>


<ul>

<li>
<Link to="/">
Dashboard
</Link>
</li>


<li>
<Link to="/books">
Books
</Link>
</li>


<li>
<Link to="/add-book">
Add Book
</Link>
</li>


<li>
<Link to="/students">
Students
</Link>
</li>


<li>
<Link to="/login">
Login
</Link>
</li>


</ul>


</div>

)

}

export default Sidebar