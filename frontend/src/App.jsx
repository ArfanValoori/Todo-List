import React, { useState, useEffect } from "react";
import API from "./api";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import Pagination from "./components/Pagination";
import "./App.css";

const App = () => {
  const [todos, setTodos] = useState([]);
  const [currentPage, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchTodos = async () => {
    try {
      const res = await API.get(`/todos?page=${currentPage}`);
      setTodos(res.data.todos);
      setTotalPages(res.data.totalPages);
    } catch (err) {
      console.log("Error fetching todos");
    }
  };

  useEffect(() => {
    fetchTodos();
  }, [currentPage]);

  return (
    <div>
      <h2>ToDo</h2>

      <TodoForm fetchTodos={fetchTodos} />

      <TodoList todos={todos} fetchTodos={fetchTodos} />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        setPage={setPage}
      />
    </div>
  );
};

export default App;