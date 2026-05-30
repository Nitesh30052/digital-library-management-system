import {useState,useEffect} from "react"

import "./Dashboard.css"


function Dashboard(){


const [books,setBooks]=useState([])



useEffect(()=>{


const savedBooks = localStorage.getItem("books")


if(savedBooks){

setBooks(JSON.parse(savedBooks))

}


},[])



const totalBooks = books.length


const availableBooks = books.filter(

book => book.status === "Available"

).length


const issuedBooks = books.filter(

book => book.status === "Issued"

).length




return(

<div>


<h1 className="page-title">
Dashboard
</h1>



<div className="dashboard-cards">


<div className="card">

<h3>Total Books</h3>

<h1>{totalBooks}</h1>

</div>



<div className="card">

<h3>Available Books</h3>

<h1>{availableBooks}</h1>

</div>



<div className="card">

<h3>Issued Books</h3>

<h1>{issuedBooks}</h1>

</div>



<div className="card">

<h3>Students</h3>

<h1>35</h1>

</div>


</div>


</div>

)


}


export default Dashboard