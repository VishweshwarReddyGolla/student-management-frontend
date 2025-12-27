import { useEffect, useState } from "react";

const API = "http://localhost:3000/api/students";

function StudentList() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");

  const fetchStudents = async (value = "") => {
    const res = await fetch(`${API}?search=${value}`);
    const data = await res.json();
    setStudents(data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const deleteStudent = async (id) => {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    fetchStudents();
  };

  return (
    <div style={styles.container}>
      <h3>Students List</h3>

      <input
        placeholder="Search by name, rollNo or course"
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          fetchStudents(e.target.value);
        }}
        style={styles.search}
      />

      {students.map((s) => (
        <div key={s._id} style={styles.card}>
          <p><b>Name:</b> {s.name}</p>
          <p><b>Roll No:</b> {s.rollNo}</p>
          <p><b>Age:</b> {s.age}</p>
          <p><b>Course:</b> {s.course}</p>

          <button onClick={() => deleteStudent(s._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "600px",
    margin: "auto"
  },
  search: {
    width: "100%",
    padding: "8px",
    marginBottom: "15px"
  },
  card: {
    border: "1px solid #ccc",
    padding: "10px",
    marginBottom: "10px"
  }
};

export default StudentList;
