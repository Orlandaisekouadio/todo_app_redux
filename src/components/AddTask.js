import React, { useState } from "react";

import { useDispatch } from "react-redux";

import { addTask } from "../redux/actions";

function AddTask() {
  const [description, setDescription] = useState("");

  const dispatch = useDispatch();

  const handleAdd = () => {
    if (!description.trim()) {
      return;
    }

    dispatch(addTask(description));

    setDescription("");
  };

  return (
    <div className="add-task">
      <input
        type="text"
        placeholder="Add new task..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button onClick={handleAdd}>Add</button>
    </div>
  );
}

export default AddTask;
