import AddBookForm from "../components/AddBookForm"
import booksData from "../data/booksData"
import {useNavigate} from "react-router-dom"


function AddBook(){


const navigate = useNavigate()


function addBook(newBook){


const savedBooks = localStorage.getItem("books")


const books = savedBooks 
? JSON.parse(savedBooks) 
: booksData



const updatedBooks = [

...books,

newBook

]


localStorage.setItem(

"books",

JSON.stringify(updatedBooks)

)


navigate("/books")


}




return(

<div>


<h1 className="page-title">
Add New Book
</h1>


<AddBookForm addBook={addBook}/>


</div>


)

}


export default AddBook