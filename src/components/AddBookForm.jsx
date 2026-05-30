import {useState} from "react"


function AddBookForm({addBook}){


const [title,setTitle]=useState("")
const [author,setAuthor]=useState("")
const [category,setCategory]=useState("")


function submitHandler(e){

e.preventDefault()


const newBook={

id:Date.now(),
title:title,
author:author,
category:category,
status:"Available"

}


addBook(newBook)


setTitle("")
setAuthor("")
setCategory("")

}



return(

<form onSubmit={submitHandler}>


<input

type="text"

placeholder="Book Title"

value={title}

onChange={(e)=>setTitle(e.target.value)}

/>


<input

type="text"

placeholder="Author"

value={author}

onChange={(e)=>setAuthor(e.target.value)}

/>



<input

type="text"

placeholder="Category"

value={category}

onChange={(e)=>setCategory(e.target.value)}

/>



<button>
Add Book
</button>


</form>


)


}


export default AddBookForm