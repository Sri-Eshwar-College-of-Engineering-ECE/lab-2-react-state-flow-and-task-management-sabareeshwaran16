import React from "react";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <div className="card">
        <h1>Task Dashboard</h1>
        <TaskInput />
        <TaskList />
      </div>
    </div>
  );
}

export default App;