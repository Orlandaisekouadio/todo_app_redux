import React from "react";

import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";
import Filter from "./components/Filter";

import "./App.css";

function App() {
  return (
    <div className="app">
      <h1>Redux Todo Application</h1>

      <AddTask />

      <Filter />

      <ListTask />
    </div>
  );
}

export default App;
