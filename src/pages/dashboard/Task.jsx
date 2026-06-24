import { useState } from "react";


export default function Task() {
  // Employees
  const [employees, setEmployees] = useState([
    {
      id: 1,
      name: "John Doe",
      department: "IT",
      salary: 50000,
    },
    {
      id: 2,
      name: "Jane Smith",
      department: "HR",
      salary: 45000,
    },
  ]);

  // Employee Form
  const [employeeForm, setEmployeeForm] = useState({
    name: "",
    department: "",
    salary: "",
  });

  const [editId, setEditId] = useState(null);

  // Search / Filter / Sort
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] =
    useState("All");
  const [sortBy, setSortBy] = useState("");

  // Tasks
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Create Login Page",
      employee: "John Doe",
      status: "Pending",
    },
  ]);

  const [taskForm, setTaskForm] = useState({
    title: "",
    employee: "",
    status: "Pending",
  });

  // Employee Form Change
  const handleEmployeeChange = (e) => {
    setEmployeeForm({
      ...employeeForm,
      [e.target.name]: e.target.value,
    });
  };

  // Add / Update Employee
  const handleEmployeeSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      setEmployees(
        employees.map((emp) =>
          emp.id === editId
            ? {
                ...emp,
                ...employeeForm,
                salary: Number(employeeForm.salary),
              }
            : emp
        )
      );

      setEditId(null);
    } else {
      setEmployees([
        ...employees,
        {
          id: Date.now(),
          ...employeeForm,
          salary: Number(employeeForm.salary),
        },
      ]);
    }

    setEmployeeForm({
      name: "",
      department: "",
      salary: "",
    });
  };

  // Edit Employee
  const editEmployee = (emp) => {
    setEditId(emp.id);

    setEmployeeForm({
      name: emp.name,
      department: emp.department,
      salary: emp.salary,
    });
  };

  // Delete Employee
  const deleteEmployee = (id) => {
    setEmployees(
      employees.filter((emp) => emp.id !== id)
    );
  };

  // Task Change
  const handleTaskChange = (e) => {
    setTaskForm({
      ...taskForm,
      [e.target.name]: e.target.value,
    });
  };

  // Add Task
  const addTask = (e) => {
    e.preventDefault();

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        ...taskForm,
      },
    ]);

    setTaskForm({
      title: "",
      employee: "",
      status: "Pending",
    });
  };

  // Delete Task
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Update Task Status
  const updateTaskStatus = (id, status) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, status }
          : task
      )
    );
  };

  // Filters
  const departments = [
    ...new Set(
      employees.map((emp) => emp.department)
    ),
  ];

  const filteredEmployees = employees
    .filter((emp) =>
      emp.name
        .toLowerCase()
        .includes(search.toLowerCase())
    )
    .filter((emp) =>
      departmentFilter === "All"
        ? true
        : emp.department === departmentFilter
    )
    .sort((a, b) => {
      if (sortBy === "name")
        return a.name.localeCompare(b.name);

      if (sortBy === "salary-low")
        return a.salary - b.salary;

      if (sortBy === "salary-high")
        return b.salary - a.salary;

      return 0;
    });

  // Statistics
  const totalEmployees = employees.length;

  const totalSalary = employees.reduce(
    (sum, emp) => sum + emp.salary,
    0
  );

  const avgSalary =
    totalEmployees > 0
      ? Math.round(totalSalary / totalEmployees)
      : 0;

  const totalTasks = tasks.length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  return (
    <div className="container">
      
      {/* Stats */}
      <div className="stats">
        <div className="card">
          <h3>Employees</h3>
          <p>{totalEmployees}</p>
        </div>

        <div className="card">
          <h3>Total Salary</h3>
          <p>₹{totalSalary.toLocaleString()}</p>
        </div>

        <div className="card">
          <h3>Average Salary</h3>
          <p>₹{avgSalary.toLocaleString()}</p>
        </div>

        <div className="card">
          <h3>Tasks</h3>
          <p>{totalTasks}</p>
        </div>

        <div className="card">
          <h3>Pending</h3>
          <p>{pendingTasks}</p>
        </div>

        <div className="card">
          <h3>Completed</h3>
          <p>{completedTasks}</p>
        </div>
      </div>

      {/* Employee Form */}
      <div className="section">
        <h2>
          {editId
            ? "Update Employee"
            : "Add Employee"}
        </h2>

        <form onSubmit={handleEmployeeSubmit}>
          <input
            name="name"
            placeholder="Name"
            value={employeeForm.name}
            onChange={handleEmployeeChange}
            required
          />

          <input
            name="department"
            placeholder="Department"
            value={employeeForm.department}
            onChange={handleEmployeeChange}
            required
          />

          <input
            type="number"
            name="salary"
            placeholder="Salary"
            value={employeeForm.salary}
            onChange={handleEmployeeChange}
            required
          />

          <button type="submit">
            {editId ? "Update" : "Add"}
          </button>
        </form>
      </div>

      {/* Controls */}
      <div className="section">
        <h2>Search & Filter</h2>

        <div className="controls">
          <input
            placeholder="Search employee..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

          <select
            value={departmentFilter}
            onChange={(e) =>
              setDepartmentFilter(e.target.value)
            }
          >
            <option value="All">
              All Departments
            </option>

            {departments.map((dept) => (
              <option
                key={dept}
                value={dept}
              >
                {dept}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value)
            }
          >
            <option value="">
              Sort By
            </option>
            <option value="name">
              Name A-Z
            </option>
            <option value="salary-low">
              Salary Low-High
            </option>
            <option value="salary-high">
              Salary High-Low
            </option>
          </select>
        </div>
      </div>

      {/* Employee Table */}
      <div className="section">
        <h2>Employees</h2>

        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Department</th>
              <th>Salary</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredEmployees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.name}</td>
                <td>{emp.department}</td>
                <td>
                  ₹{emp.salary.toLocaleString()}
                </td>

                <td>
                  <button
                    className="edit"
                    onClick={() =>
                      editEmployee(emp)
                    }
                  >
                    Edit
                  </button>

                  <button
                    className="delete"
                    onClick={() =>
                      deleteEmployee(emp.id)
                    }
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Task Form */}
      <div className="section">
        <h2>Add Task</h2>

        <form onSubmit={addTask}>
          <input
            name="title"
            placeholder="Task Title"
            value={taskForm.title}
            onChange={handleTaskChange}
            required
          />

          <select
            name="employee"
            value={taskForm.employee}
            onChange={handleTaskChange}
            required
          >
            <option value="">
              Assign Employee
            </option>

            {employees.map((emp) => (
              <option
                key={emp.id}
                value={emp.name}
              >
                {emp.name}
              </option>
            ))}
          </select>

          <select
            name="status"
            value={taskForm.status}
            onChange={handleTaskChange}
          >
            <option>
              Pending
            </option>
            <option>
              In Progress
            </option>
            <option>
              Completed
            </option>
          </select>

          <button type="submit">
            Add Task
          </button>
        </form>
      </div>

      {/* Tasks Table */}
      <div className="section">
        <h2>Task Management</h2>

        <table>
          <thead>
            <tr>
              <th>Task</th>
              <th>Employee</th>
              <th>Status</th>
              <th>Update</th>
              <th>Delete</th>
            </tr>
          </thead>

          <tbody>
            {tasks.map((task) => (
              <tr key={task.id}>
                <td>{task.title}</td>

                <td>{task.employee}</td>

                <td>
                  <span
                    className={
                      task.status ===
                      "Completed"
                        ? "completed"
                        : task.status ===
                          "In Progress"
                        ? "progress"
                        : "pending"
                    }
                  >
                    {task.status}
                  </span>
                </td>

                <td>
                  <select
                    value={task.status}
                    onChange={(e) =>
                      updateTaskStatus(
                        task.id,
                        e.target.value
                      )
                    }
                  >
                    <option>
                      Pending
                    </option>
                    <option>
                      In Progress
                    </option>
                    <option>
                      Completed
                    </option>
                  </select>
                </td>

                <td>
                  <button
                    className="delete"
                    onClick={() =>
                      deleteTask(task.id)
                    }
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}