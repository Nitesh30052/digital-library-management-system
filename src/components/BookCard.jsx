function BookCard({book, deleteBook, updateStatus}){


return(

<div className="book-card">


<h2>{book.title}</h2>


<p>
Author: {book.author}
</p>


<p>
Category: {book.category}
</p>



<h4>
Status : {book.status}
</h4>



<button

onClick={()=>updateStatus(book.id)}

>

{

book.status === "Available"

?

"Issue Book"

:

"Return Book"

}

</button>



<button

onClick={()=>deleteBook(book.id)}

>

Delete

</button>



</div>


)


}


export default BookCard