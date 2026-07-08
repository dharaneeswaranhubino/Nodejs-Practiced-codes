import axios from "axios";
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Updates = () => {
  const [book, setBook] = useState({
    title: "",
    desc: "",
    prics: null,
    cover: "",
  });
  const navigate = useNavigate();
  const location = useLocation();
//   console.log(location.pathname.split("/")[2]);
const bookId = location.pathname.split("/")[2];
  

  const handleChange = (e) => {
    setBook((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };
  //   console.log(book);

  const handleClick = async (e) => {
    e.preventDefault();
    try{
        await axios.put(`http://localhost:5000/books/${bookId}`,book);
        navigate("/");
    }catch(err){
        console.log(err);
        
    }
  };

  return (
    <div className="form">
      <h1>Updates the Books</h1>
      <input
        type="text"
        placeholder="title"
        onChange={handleChange}
        name="title"
      />
      <input
        type="text"
        placeholder="desc"
        onChange={handleChange}
        name="desc"
      />
      <input
        type="number"
        placeholder="price"
        onChange={handleChange}
        name="price"
      />
      <input
        type="text"
        placeholder="cover"
        onChange={handleChange}
        name="cover"
      />

      <button className="formButton" onClick={handleClick}>Updates</button>
    </div>
  );
};

export default Updates;
