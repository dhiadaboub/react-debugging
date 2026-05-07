import React, { useState } from "react";

const Filter = ({ onFilterChange }) => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  const handleChange = () => {
    onFilterChange(title, author);
  };

  return (
    <div>
      <h3>🔍 Filtrer les livres</h3>
      <input
        type="text"
        placeholder="Titre"
        value={title}
        onChange={(e) => {
          setTitle(e.target.value);
          handleChange();
        }}
      />
      <input
        type="text"
        placeholder="Auteur"
        value={author}
        onChange={(e) => {
          setAuthor(e.target.value);
          handleChange();
        }}
      />
    </div>
  );
};

export default Filter;
