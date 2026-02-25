import React from "react";
import API from "../api";

const TodoItem = ({ todo, fetchTodos }) => {
  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this todo?")) {
      await API.delete(`/todos/${todo._id}`);
      fetchTodos();
    }
  };

  const handleStatusChange = async (e) => {
    await API.put(`/todos/${todo._id}`, { ...todo, status: e.target.value });
    fetchTodos();
  };

  return (
    <div>
      <h3>{todo.title}</h3>
      <p>{todo.description}</p>
      <select value={todo.status} onChange={handleStatusChange}>
        <option>Pending</option>
        <option>In-Progress</option>
        <option>Completed</option>
      </select>
      <button onClick={handleDelete}>Delete</button>
    </div>
  );
};

export default TodoItem;
