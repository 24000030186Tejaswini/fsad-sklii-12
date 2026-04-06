import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    id: null,
    name: "",
    email: "",
    course: "",
  });

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = () => {
    axios.get("http://localhost:8080/students")
      .then(res => setStudents(res.data));
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ADD or UPDATE
  const handleSubmit = () => {
    if (form.id) {
      // UPDATE
      axios.put(`http://localhost:8080/students/${form.id}`, form)
        .then(() => {
          fetchStudents();
          resetForm();
        });
    } else {
      // ADD
      axios.post("http://localhost:8080/students", form)
        .then(() => {
          fetchStudents();
          resetForm();
        });
    }
  };

  const deleteStudent = (id) => {
    axios.delete(`http://localhost:8080/students/${id}`)
      .then(() => fetchStudents());
  };

  // PREFILL FORM
  const editStudent = (student) => {
    setForm(student);
  };

  const resetForm = () => {
    setForm({ id: null, name: "", email: "", course: "" });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Student Management</h2>

      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
      <input name="course" placeholder="Course" value={form.course} onChange={handleChange} />

      <button onClick={handleSubmit}>
        {form.id ? "Update" : "Add"}
      </button>

      <ul>
        {students.map(s => (
          <li key={s.id}>
            {s.name} - {s.email} - {s.course}

            <button onClick={() => editStudent(s)}>Edit</button>
            <button onClick={() => deleteStudent(s.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;