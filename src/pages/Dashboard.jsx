import { useState } from "react";
import Navbar from "../components/Navbar";
import EmployeeList from "../components/EmployeeList";
import EmployeeForm from "../components/EmployeeForm";

const Dashboard = () => {
  const [employees, setEmployees] = useState([]);
  const [editingEmployee, setEditingEmployee] = useState(null);

  // Add employee
  const addEmployee = (employee) => {
    setEmployees([...employees, employee]);
  };

  // Edit employee
  const handleEditEmployee = (employee) => {
    setEditingEmployee(employee);
  };

  // Update employee
  const handleUpdateEmployee = (updatedEmployee) => {
    setEmployees(
      employees.map((emp) =>
        emp.id === updatedEmployee.id ? updatedEmployee : emp
      )
    );
    setEditingEmployee(null);
  };

  // Delete employee
  const handleDeleteEmployee = (id) => {
    setEmployees(employees.filter((emp) => emp.id !== id));
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Employee Management Dashboard</h2>

      <EmployeeForm
        addEmployee={addEmployee}
        editingEmployee={editingEmployee}
        onUpdatedEmployee={handleUpdateEmployee}
      />

      <EmployeeList
        employees={employees}
        onEdit={handleEditEmployee}
        onDelete={handleDeleteEmployee}
      />

      <Navbar />
    </div>
  );
};

export default Dashboard;
