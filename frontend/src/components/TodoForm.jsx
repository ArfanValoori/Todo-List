import React, { useState } from "react";
import API from "../api";

const TodoForm = ({ fetchTodos }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/todos", { title, description });
      setTitle("");
      setDescription("");
      fetchTodos();
    } catch (err) {
      alert("Error adding todo");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter Title"
        required
      />
      <input
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Enter Description"
      />
      <button type="submit">Add Todo</button>
    </form>
  );
};

export default TodoForm;
