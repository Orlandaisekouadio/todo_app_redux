import React, { useState } from "react";

import { useDispatch } from "react-redux";

import { toggleTask, editTask } from "../redux/actions";

function Task({ task }) {
  const dispatch = useDispatch();

  const [isEditing, setIsEditing] = useState(false);

  const [newDescription, setNewDescription] = useState(task.description);

  const handleEdit = () => {
    dispatch(editTask(task.id, newDescription));

    setIsEditing(false);
  };

  return (
    <div className={task.isDone ? "task done" : "task"}>
      {isEditing ? (
        <>
          <input
            type="text"
            value={newDescription}
            onChange={(e) => setNewDescription(e.target.value)}
          />

          <button onClick={handleEdit}>Save</button>
        </>
      ) : (
        <>
          <h3>{task.description}</h3>

          <div>
            <button onClick={() => dispatch(toggleTask(task.id))}>
              {task.isDone ? "Undo" : "Done"}
            </button>

            <button onClick={() => setIsEditing(true)}>Edit</button>
          </div>
        </>
      )}
    </div>
  );
}

export default Task;
