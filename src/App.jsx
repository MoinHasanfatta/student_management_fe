import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [marks, setMarks] = useState("");
  const [editId, setEditId] = useState(null);

  const API_URL = "http://localhost:8080/students";

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    const response = await axios.get(API_URL);
    setStudents(response.data);
  };

  const resetForm = () => {
    setName("");
    setCourse("");
    setMarks("");
    setEditId(null);
  };

  const saveStudent = async () => {
    if (!name || !course || !marks) {
      alert("Please fill all fields");
      return;
    }

    const student = {
      name,
      course,
      marks: Number(marks),
    };

    if (editId === null) {
      await axios.post(API_URL, student);
    } else {
      await axios.put(`${API_URL}/${editId}`, student);
    }

    fetchStudents();
    resetForm();
  };

  const editStudent = (student) => {
    setEditId(student.id);
    setName(student.name);
    setCourse(student.course);
    setMarks(student.marks);
  };

  const deleteStudent = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete?");
    if (!confirmDelete) return;

    await axios.delete(`${API_URL}/${id}`);
    fetchStudents();
  };

  const getGrade = (marks) => {
    if (marks >= 85) return { bg: "success", label: "A" };
    if (marks >= 70) return { bg: "primary", label: "B" };
    if (marks >= 55) return { bg: "warning", label: "C" };
    return { bg: "danger", label: "D" };
  };

  return (
    <div className="container py-4" style={{ maxWidth: "720px" }}>

      {/* ── Header ── */}
      <div className="text-center mb-4">
        <h2 className="fw-bold text-primary">
          <i className="bi bi-mortarboard-fill me-2"></i>
          Student Management
        </h2>
        <p className="text-muted small">Add, edit and delete student records</p>
      </div>

      {/* ── Form Card ── */}
      <div className="card shadow-sm border-0 mb-4 rounded-3">
        <div className="card-body p-4">
          <h5 className="card-title mb-3 text-secondary">
            <i className={`bi ${editId === null ? "bi-person-plus-fill" : "bi-pencil-fill"} me-2`}></i>
            {editId === null ? "Add New Student" : "Edit Student"}
          </h5>

          <div className="row g-3">
            <div className="col-md-4">
              <label className="form-label small fw-semibold">Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="col-md-4">
              <label className="form-label small fw-semibold">Course</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter course"
                value={course}
                onChange={(e) => setCourse(e.target.value)}
              />
            </div>
            <div className="col-md-4">
              <label className="form-label small fw-semibold">Marks</label>
              <input
                type="number"
                className="form-control"
                placeholder="Enter marks"
                value={marks}
                onChange={(e) => setMarks(e.target.value)}
              />
            </div>
          </div>

          <div className="mt-3 d-flex gap-2">
            <button
              className={`btn px-4 ${editId === null ? "btn-primary" : "btn-warning"}`}
              onClick={saveStudent}
            >
              <i className={`bi ${editId === null ? "bi-plus-circle" : "bi-check-circle"} me-1`}></i>
              {editId === null ? "Add Student" : "Update Student"}
            </button>

            {editId !== null && (
              <button className="btn btn-outline-secondary" onClick={resetForm}>
                <i className="bi bi-x-circle me-1"></i>Cancel
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ── Student Count ── */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="text-secondary mb-0">
          <i className="bi bi-people-fill me-2"></i>Students
        </h5>
        <span className="badge bg-primary rounded-pill">
          {students.length} record{students.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* ── Empty State ── */}
      {students.length === 0 && (
        <div className="text-center py-5 text-muted">
          <i className="bi bi-inbox" style={{ fontSize: "2.5rem" }}></i>
          <p className="mt-2">No students yet. Add one above!</p>
        </div>
      )}

      {/* ── Student Cards ── */}
      {students.map((student) => {
        const grade = getGrade(student.marks);
        return (
          <div
            key={student.id}
            className="card border-0 shadow-sm mb-3 rounded-3"
            style={{ borderLeft: `4px solid var(--bs-${grade.bg})` }}
          >
            <div className="card-body d-flex align-items-center gap-3 flex-wrap">

              {/* Avatar circle */}
              <div
                className={`rounded-circle d-flex align-items-center justify-content-center text-white fw-bold flex-shrink-0 bg-${grade.bg}`}
                style={{ width: "48px", height: "48px", fontSize: "18px" }}
              >
                {student.name.charAt(0).toUpperCase()}
              </div>

              {/* Name & Course */}
              <div className="flex-grow-1">
                <div className="fw-semibold" style={{ fontSize: "15px" }}>
                  {student.name}
                </div>
                <div className="text-muted small">
                  <i className="bi bi-book-fill me-1"></i>
                  {student.course}
                </div>
              </div>

              {/* Marks badge */}
              <span className={`badge bg-${grade.bg} rounded-pill px-3 py-2`}>
                <i className="bi bi-star-fill me-1"></i>
                {student.marks} marks &nbsp;·&nbsp; Grade {grade.label}
              </span>

              {/* Action buttons */}
              <div className="d-flex gap-2 flex-shrink-0">
                <button
                  className="btn btn-sm btn-outline-primary"
                  onClick={() => editStudent(student)}
                >
                  <i className="bi bi-pencil-fill me-1"></i>Edit
                </button>
                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => deleteStudent(student.id)}
                >
                  <i className="bi bi-trash-fill me-1"></i>Delete
                </button>
              </div>

            </div>
          </div>
        );
      })}

    </div>
  );
}

export default App;