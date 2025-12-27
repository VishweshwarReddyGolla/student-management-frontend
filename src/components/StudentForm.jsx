import { useState } from "react";

const API = "http://localhost:3000/api/students";

function StudentForm() {
  const [form, setForm] = useState({
    name: "",
    rollNo: "",
    age: "",
    course: "",
    _id: null
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form._id) {
      // UPDATE
      await fetch(`${API}/${form._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
    } else {
      // ADD
      await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
    }

    window.location.reload();
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h3>{form._id ? "Update Student" : "Add Student"}</h3>

      <input name="name" placeholder="Name" onChange={handleChange} required />
      <input name="rollNo" placeholder="Roll No" onChange={handleChange} required />
      <input name="age" placeholder="Age" onChange={handleChange} required />
      <input name="course" placeholder="Course" onChange={handleChange} required />

      <button type="submit">
        {form._id ? "Update" : "Add"}
      </button>
    </form>
  );
}

const styles = {
  form: {
    maxWidth: "400px",
    margin: "20px auto",
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  }
};

export default StudentForm;
