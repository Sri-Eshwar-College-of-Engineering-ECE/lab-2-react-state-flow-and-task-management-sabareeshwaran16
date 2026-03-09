import React from "react";
import { useDispatch } from "react-redux";
import { toggleTask, deleteTask } from "../features/tasks/taskSlice";
import "./TaskItem.css";

function TaskItem({ task }) {
  const dispatch = useDispatch();

  return (
    <div className="task-item">
      <span className={task.completed ? "completed" : ""}>
        {task.title}
      </span>

      <div className="buttons">
        <button className="toggle" onClick={() => dispatch(toggleTask(task.id))}>
          ✓
        </button>

        <button className="delete" onClick={() => dispatch(deleteTask(task.id))}>
          ✕
        </button>
      </div>
    </div>
  );
}

export default TaskItem;