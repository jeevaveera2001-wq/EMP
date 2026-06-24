import { useState } from "react";
import Task from "./Task";
import Header from "../../component/header/header";

function Dashboard() {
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
    {
      id: 3,
      name: "Michael Brown",
      department: "Finance",
      salary: 65000,
    },
  ]);

  const [formData, setFormData] = useState({
    name: "",
    department: "",
    salary: "",
  });

  const [editId, setEditId] = useState(null);

  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [sortBy, setSortBy] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      setEmployees(
        employees.map((emp) =>
          emp.id === editId
            ? {
                ...emp,
                ...formData,
                salary: Number(formData.salary),
              }
            : emp
        )
      );

      setEditId(null);
    } else {
      const newEmployee = {
        id: Date.now(),
        ...formData,
        salary: Number(formData.salary),
      };

      setEmployees([...employees, newEmployee]);
    }

    setFormData({
      name: "",
      department: "",
      salary: "",
    });
  };

  const handleEdit = (emp) => {
    setEditId(emp.id);

    setFormData({
      name: emp.name,
      department: emp.department,
      salary: emp.salary,
    });
  };

  const handleDelete = (id) => {
    setEmployees(employees.filter((emp) => emp.id !== id));
  };

  const departments = [
    ...new Set(employees.map((emp) => emp.department)),
  ];

  const filteredEmployees = employees
    .filter((emp) =>
      emp.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter((emp) =>
      departmentFilter === "All"
        ? true
        : emp.department === departmentFilter
    )
    .sort((a, b) => {
      if (sortBy === "name") {
        return a.name.localeCompare(b.name);
      }

      if (sortBy === "salary-low") {
        return a.salary - b.salary;
      }

      if (sortBy === "salary-high") {
        return b.salary - a.salary;
      }

      return 0;
    });

  const totalEmployees = employees.length;

  const totalSalary = employees.reduce(
    (sum, emp) => sum + emp.salary,
    0
  );

  const avgSalary =
    totalEmployees > 0
      ? Math.round(totalSalary / totalEmployees)
      : 0;

  return (
    <div className="container">
      <Header/>
      
      
      {/* Search / Filter / Sort */}
      <div className="controls">
        <input
          type="text"
          placeholder="Search employee..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={departmentFilter}
          onChange={(e) =>
            setDepartmentFilter(e.target.value)
          }
        >
          <option value="All">All Departments</option>

          {departments.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="">Sort By</option>
          <option value="name">Name (A-Z)</option>
          <option value="salary-low">
            Salary Low → High
          </option>
          <option value="salary-high">
            Salary High → Low
          </option>
        </select>
      </div>

    
      <Task/>
    </div>
  );
}





export default Dashboard;