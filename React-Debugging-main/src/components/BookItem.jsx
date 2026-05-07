import React from "react";

const BookItem = ({ book }) => {
  return (
    <div style={{ margin: "10px 0" }}>
      <strong>{book.title}</strong> — <em>{book.author}</em>
    </div>
  );
};

export default BookItem;
