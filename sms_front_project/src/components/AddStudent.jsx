import React, { useEffect, useState } from "react";

function StudentManager() {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    roll_number: "",
    age: "",
    email: "",
    department: "",
  });
  const [editingId, setEditingId] = useState(null);

  // Fetch all students
  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/students/")
      .then((res) => res.json())
      .then((data) => setStudents(data));
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Add student
  const handleAdd = () => {
    fetch("http://127.0.0.1:8000/api/students/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })
      .then((res) => res.json())
      .then((newStudent) => {
        setStudents([...students, newStudent]);
        setFormData({ name: "", roll_number: "", age: "", email: "", department: "" });
      });
  };

  // Delete student
  const handleDelete = (id) => {
    fetch(`http://127.0.0.1:8000/api/students/${id}/`, {
      method: "DELETE",
    }).then(() => {
      setStudents(students.filter((s) => s.id !== id));
    });
  };

  // Edit student (open form)
  const handleEdit = (student) => {
    setEditingId(student.id);
    setFormData(student);
  };

  // Update student
  const handleUpdate = () => {
    fetch(`http://127.0.0.1:8000/api/students/${editingId}/`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })
      .then((res) => res.json())
      .then((updatedStudent) => {
        setStudents(students.map((s) => (s.id === editingId ? updatedStudent : s)));
        setEditingId(null);
        setFormData({ name: "", roll_number: "", age: "", email: "", department: "" });
      });
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">🎓 Student Management</h1>

      {/* Add / Edit Form */}
      <div className="mb-6 p-4 border rounded bg-gray-100">
        <h2 className="text-lg font-semibold mb-2">
          {editingId ? "✏️ Update Student" : "Add Student Here"}
        </h2>

        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          className="border p-2 m-1"
        /><br/>

        <input
          type="text"
          name="roll_number"
          placeholder="Roll No"
          value={formData.roll_number}
          onChange={handleChange}
          className="border p-2 m-1"
        /><br/>

        <input
          type="number"
          name="age"
          placeholder="Age"
          value={formData.age}
          onChange={handleChange}
          className="border p-2 m-1"
        /><br/>

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="border p-2 m-1"
        /><br/>

        <input
          type="text"
          name="department"
          placeholder="Department"
          value={formData.department}
          onChange={handleChange}
          className="border p-2 m-1"
        /><br/><br/>
        

        {editingId ? (
          <button
            className="bg-green-500 text-white px-3 py-1 rounded ml-2"
            onClick={handleUpdate}
          >
            Save Changes
          </button>
        ) : (
          <button
            className="bg-blue-500 text-white px-3 py-1 rounded ml-2"
            onClick={handleAdd}
          >
            ➕Add Student
          </button> 
        )}<br/><br/>
        
        {editingId && (
          <button
            className="bg-gray-400 text-white px-3 py-1 rounded ml-2"
            onClick={() => {
              setEditingId(null);
              setFormData({ name: "", roll_number: "", age: "", email: "", department: "" });
            }}
          >
            Cancel
          </button>
        )}
      </div>

      {/* Student Table */}
      <table className="table-auto border-collapse border border-gray-400 w-full">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-gray-400 px-4 py-2">ID</th>
            <th className="border border-gray-400 px-4 py-2">Name</th>
            <th className="border border-gray-400 px-4 py-2">Roll No</th>
            <th className="border border-gray-400 px-4 py-2">Age</th>
            <th className="border border-gray-400 px-4 py-2">Email</th>
            <th className="border border-gray-400 px-4 py-2">Department</th>
            <th className="border border-gray-400 px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td className="border px-4 py-2">{s.id}</td>
              <td className="border px-4 py-2">{s.name}</td>
              <td className="border px-4 py-2">{s.roll_number}</td>
              <td className="border px-4 py-2">{s.age}</td>
              <td className="border px-4 py-2">{s.email}</td>
              <td className="border px-4 py-2">{s.department}</td>
              <td className="border px-4 py-2">
                <button
                  className="bg-yellow-400 px-2 py-1 rounded mr-2"
                  onClick={() => handleEdit(s)}
                >
                  Edit
                </button>
                <button
                  className="bg-red-500 text-white px-2 py-1 rounded"
                  onClick={() => handleDelete(s.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentManager;


