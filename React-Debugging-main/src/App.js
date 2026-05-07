import React, { useState } from "react";
import booksData from "./components/booksData";
import Filter from "./components/Filter";
import BookList from "./components/BookList";
import AddBookForm from "./components/AddBookForm";
import "./App.css";

const App = () => {
  const [books, setBooks] = useState(booksData);
  const [filterTitle, setFilterTitle] = useState("");
  const [filterAuthor, setFilterAuthor] = useState("");

  const handleAddBook = (newBook) => {
    setBooks((prev) => [...prev, newBook]);
  };

  const handleFilterChange = (title, author) => {
    setFilterTitle(title);
    setFilterAuthor(author);
  };

  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(filterTitle.toLowerCase()) &&
      book.author.toLowerCase().includes(filterAuthor.toLowerCase())
  );

  return (
    <div className="App">
      <h1>📚 Gestionnaire de livres</h1>
      <Filter onFilterChange={handleFilterChange} />
      <BookList books={filteredBooks} />
      <AddBookForm onAdd={handleAddBook} />
    </div>
  );
};

export default App;
