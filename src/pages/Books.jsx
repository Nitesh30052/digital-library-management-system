import { useState, useEffect } from "react"

import booksData from "../data/booksData"
import BookCard from "../components/BookCard"

import "./Books.css"

function Books() {

  const [books, setBooks] = useState(() => {
    const savedBooks = localStorage.getItem("books")

    return savedBooks
      ? JSON.parse(savedBooks)
      : booksData
  })

  const [search, setSearch] = useState("")

  const [category, setCategory] = useState("All")

  useEffect(() => {

    localStorage.setItem(
      "books",
      JSON.stringify(books)
    )

  }, [books])



  function deleteBook(id) {

    const updatedBooks = books.filter(
      book => book.id !== id
    )

    setBooks(updatedBooks)

  }



  function updateStatus(id) {

    const updatedBooks = books.map(book => {

      if (book.id === id) {

        return {

          ...book,

          status:
            book.status === "Available"
              ? "Issued"
              : "Available"

        }

      }

      return book

    })

    setBooks(updatedBooks)

  }



  const filteredBooks = books.filter(book => {

    const matchesSearch =
      book.title.toLowerCase().includes(
        search.toLowerCase()
      )

    const matchesCategory =
      category === "All"
        ? true
        : book.category === category

    return matchesSearch && matchesCategory

  })



  return (

    <div>

      <h1 className="page-title">
        Books Management
      </h1>


      <input
        className="search-box"
        type="text"
        placeholder="Search books..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />


      <select
        className="category-filter"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >

        <option value="All">
          All Categories
        </option>

        <option value="Programming">
          Programming
        </option>

        <option value="Fantasy">
          Fantasy
        </option>

        <option value="AI">
          AI
        </option>

        <option value="Database">
          Database
        </option>

        <option value="Frontend">
          Frontend
        </option>

        <option value="Web Development">
          Web Development
        </option>

      </select>


      <div className="books-container">

        {

          filteredBooks.map(book => (

            <BookCard

              key={book.id}

              book={book}

              deleteBook={deleteBook}

              updateStatus={updateStatus}

            />

          ))

        }

      </div>

    </div>

  )

}

export default Books