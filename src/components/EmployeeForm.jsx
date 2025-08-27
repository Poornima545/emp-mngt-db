import { useEffect, useState } from "react";

const EmployeeForm = ({ addEmployee, editingEmployee, updateEmployee }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "",
    department: ""
  });


  //prefill form
  useEffect(() => {
    if (editingEmployee) {
      setFormData(editingEmployee);
    }
  }, [editingEmployee]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingEmployee) {
      updateEmployee(formData); // update
    } else {
      addEmployee({ ...formData, id: Date.now() }); // add new
    }

    setFormData({ name: "", email: "", role: "", department: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="role"
        placeholder="Role"
        value={formData.role}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="department"
        placeholder="Department"
        value={formData.department}
        onChange={handleChange}
        required
      />

      <button type="submit">Add Employee</button>
    </form>
  );
};

export default EmployeeForm;
