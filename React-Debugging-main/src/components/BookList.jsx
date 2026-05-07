import React from "react";
import BookItem from "./BookItem";

const BookList = ({ books }) => {
  return (
    <div>
      <h3>📘 Liste des livres</h3>
      {books.length === 0 ? (
        <p>Aucun livre trouvé.</p>
      ) : (
        books.map((book) => <BookItem key={book.id} book={book} />)
      )}
    </div>
  );
};

export default BookList;
