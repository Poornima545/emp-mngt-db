import { useState } from "react";

export default function EmployeeList() {
    const [employees, setEmployees] = useState([]);

    const handleDelete = (id) => {
        setEmployees(employees.filter((emp) => emp.id !== id));
    };

    return (
        <div>
            <h3>Employee List</h3>
            {employees.length > 0 ? (
                <table border="1" cellPadding="8" width="100%">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Department</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {employees.map((emp) => (
                            <tr key={emp.id}>
                                <td>{emp.name}</td>
                                <td>{emp.email}</td>
                                <td>{emp.role}</td>
                                <td>{emp.department}</td>
                                <td>
                                    <button>Edit</button>
                                    <button onClick={() => handleDelete(emp.id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) : (
                <p>No employees found.</p>
            )}
        </div>
    );
}
