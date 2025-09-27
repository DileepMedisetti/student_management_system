import React from "react";
import StudentList from "./components/StudentList";
import AddStudent from "./components/AddStudent";
import './App.css';

function App() {
  return (
    <div>
      <AddStudent />
      <StudentList />
    </div>
  );
}

export default App;

