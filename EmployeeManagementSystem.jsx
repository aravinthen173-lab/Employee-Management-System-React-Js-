import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const initialEmployees = [
  {
    id: 1,
    name: "Arun",
    email: "arun@gmail.com",
    department: "Development",
    designation: "Software Engineer",
    joiningDate: "2022-01-15",
  },
  {
    id: 2,
    name: "Bala",
    email: "bala@gmail.com",
    department: "QA",
    designation: "QA Analyst",
    joiningDate: "2021-07-10",
  },
  {
    id: 3,
    name: "Rahul Verma",
    email: "rahul.verma@gmail.com",
    department: "HR",
    designation: "HR Manager",
    joiningDate: "2020-03-20",
  },
];

const EmployeeManagementSystem = () => {
  const [employees, setEmployees] = useState(initialEmployees);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
    designation: "",
    joiningDate: "",
  });

  // For add new employee
  const [addForm, setAddForm] = useState({
    name: "",
    email: "",
    department: "",
    designation: "",
    joiningDate: "",
  });

  const handleEdit = (emp) => {
    setEditId(emp.id);
    setForm({
      name: emp.name,
      email: emp.email,
      department: emp.department,
      designation: emp.designation,
      joiningDate: emp.joiningDate,
    });
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = (id) => {
    setEmployees((prev) =>
      prev.map((emp) =>
        emp.id === id ? { ...emp, ...form } : emp
      )
    );
    setEditId(null);
    setForm({
      name: "",
      email: "",
      department: "",
      designation: "",
      joiningDate: "",
    });
  };

  const handleCancel = () => {
    setEditId(null);
    setForm({
      name: "",
      email: "",
      department: "",
      designation: "",
      joiningDate: "",
    });
  };

  // Handle add new `employee
  const handleAddChange = (e) => {
    setAddForm({ ...addForm, [e.target.name]: e.target.value });
  };

  const handleAddEmployee = (e) => {
    e.preventDefault();
    if (
      !addForm.name ||
      !addForm.email ||
      !addForm.department ||
      !addForm.designation ||
      !addForm.joiningDate
    ) {
      alert("Please fill all fields.");
      return;
    }
    setEmployees([
      ...employees,
      {
        ...addForm,
        id: employees.length ? employees[employees.length - 1].id + 1 : 1,
      },
    ]);
    setAddForm({
      name: "",
      email: "",
      department: "",
      designation: "",
      joiningDate: "",
    });
  };

  // Delete employee
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      setEmployees(employees.filter(emp => emp.id !== id));
      if (editId === id) {
        setEditId(null);
        setForm({
          name: "",
          email: "",
          department: "",
          designation: "",
          joiningDate: "",
        });
      }
    }
  };

  return (
    <div className="container py-5" style={{ maxWidth: 1100 }}>
      <div className="mb-4">
        <h2 className="fw-bold text-primary">Employee Management System</h2>
        <p className="text-secondary mb-0">
          Manage your employees efficiently. Add, edit, or delete employee details below.
        </p>
      </div>

      {/* Add Employee Form */}
      <div className="card mb-4 shadow-sm">
        <div className="card-body">
          <form className="row g-3 align-items-end" onSubmit={handleAddEmployee}>
            <div className="col-md-2">
              <label className="form-label">Name</label>
              <input
                type="text"
                className="form-control"
                name="name"
                value={addForm.name}
                onChange={handleAddChange}
                required
              />
            </div>
            <div className="col-md-2">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                name="email"
                value={addForm.email}
                onChange={handleAddChange}
                required
              />
            </div>
            <div className="col-md-2">
              <label className="form-label">Department</label>
              <input
                type="text"
                className="form-control"
                name="department"
                value={addForm.department}
                onChange={handleAddChange}
                required
              />
            </div>
            <div className="col-md-2">
              <label className="form-label">Designation</label>
              <input
                type="text"
                className="form-control"
                name="designation"
                value={addForm.designation}
                onChange={handleAddChange}
                required
              />
            </div>
            <div className="col-md-2">
              <label className="form-label">Joining Date</label>
              <input
                type="date"
                className="form-control"
                name="joiningDate"
                value={addForm.joiningDate}
                onChange={handleAddChange}
                required
              />
            </div>
            <div className="col-md-2 d-grid">
              <button type="submit" className="btn btn-success">
                Add Employee
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Employee Table */}
      <div className="card shadow-sm">
        <div className="card-body">
          <table className="table table-striped align-middle text-center">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Designation</th>
                <th>Joining Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp, idx) => (
                <tr key={emp.id}>
                  <td>{idx + 1}</td>
                  <td>
                    {editId === emp.id ? (
                      <input
                        type="text"
                        className="form-control"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                      />
                    ) : (
                      emp.name
                    )}
                  </td>
                  <td>
                    {editId === emp.id ? (
                      <input
                        type="email"
                        className="form-control"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                      />
                    ) : (
                      emp.email
                    )}
                  </td>
                  <td>
                    {editId === emp.id ? (
                      <input
                        type="text"
                        className="form-control"
                        name="department"
                        value={form.department}
                        onChange={handleChange}
                      />
                    ) : (
                      emp.department
                    )}
                  </td>
                  <td>
                    {editId === emp.id ? (
                      <input
                        type="text"
                        className="form-control"
                        name="designation"
                        value={form.designation}
                        onChange={handleChange}
                      />
                    ) : (
                      emp.designation
                    )}
                  </td>
                  <td>
                    {editId === emp.id ? (
                      <input
                        type="date"
                        className="form-control"
                        name="joiningDate"
                        value={form.joiningDate}
                        onChange={handleChange}
                      />
                    ) : (
                      emp.joiningDate
                    )}
                  </td>
                  <td>
                    {editId === emp.id ? (
                      <>
                        <button
                          className="btn btn-success btn-sm me-2"
                          onClick={() => handleSave(emp.id)}
                        >
                          Save
                        </button>
                        <button
                          className="btn btn-secondary btn-sm me-2"
                          onClick={handleCancel}
                        >
                          Cancel
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(emp.id)}
                        >
                          Delete
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          className="btn btn-primary btn-sm me-2"
                          onClick={() => handleEdit(emp)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(emp.id)}
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
              {employees.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-muted">
                    No employees found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default EmployeeManagementSystem;