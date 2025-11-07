import React from 'react';

export default function EmployeeList({ employees, setEditing, apiBase, onDelete }) {

  const doDelete = async (id) => {
    if (!window.confirm('Delete this employee?')) return;
    try {
      const res = await fetch(`${apiBase}/employees/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Delete failed');
      onDelete(id);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <section className="card">
      <h2>Employees</h2>
      {employees.length===0 ? <div>No employees yet</div> : (
        <table className="emp-table">
          <thead><tr><th>Name</th><th>Role</th><th>Salary</th><th>Email</th><th>Actions</th></tr></thead>
          <tbody>
            {employees.map(emp=>(
              <tr key={emp._id}>
                <td>{emp.name}</td>
                <td>{emp.role}</td>
                <td>{emp.salary}</td>
                <td>{emp.email || '-'}</td>
                <td>
                  <button onClick={()=>setEditing(emp)}>Edit</button>
                  <button onClick={()=>doDelete(emp._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
