import { ADD_TASK, TOGGLE_TASK, EDIT_TASK, SET_FILTER } from "./actionTypes";

// Add new task
export const addTask = (description) => {
  return {
    type: ADD_TASK,
    payload: {
      id: Date.now(),
      description,
      isDone: false,
    },
  };
};

// Toggle task status
export const toggleTask = (id) => {
  return {
    type: TOGGLE_TASK,
    payload: id,
  };
};

// Edit task
export const editTask = (id, description) => {
  return {
    type: EDIT_TASK,
    payload: {
      id,
      description,
    },
  };
};

// Set filter
export const setFilter = (filter) => {
  return {
    type: SET_FILTER,
    payload: filter,
  };
};
