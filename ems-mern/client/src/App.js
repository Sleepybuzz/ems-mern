import React, { useEffect, useState } from 'react';
import EmployeeForm from './components/EmployeeForm';
import EmployeeList from './components/EmployeeList';

const API = process.env.REACT_APP_API_BASE || 'http://localhost:5000/api';

export default function App(){
  const [employees, setEmployees] = useState([]);
  const [editing, setEditing] = useState(null);

  const fetchEmployees = async () => {
    try {
      const res = await fetch(`${API}/employees`);
      const data = await res.json();
      setEmployees(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(()=>{ fetchEmployees(); }, []);

  const onAdd = (emp) => {
    setEmployees(prev => [emp, ...prev]);
  };
  const onUpdate = (emp) => {
    setEmployees(prev => prev.map(p => p._id === emp._id ? emp : p));
    setEditing(null);
  };
  const onDelete = (id) => {
    setEmployees(prev => prev.filter(p => p._id !== id));
  };

  return (
    <div className="container">
      <header>
        <h1>Employee Management System</h1>
      </header>
      <main>
        <EmployeeForm apiBase={API} onAdd={onAdd} editing={editing} onUpdate={onUpdate} />
        <EmployeeList employees={employees} setEditing={setEditing} apiBase={API} onDelete={onDelete} />
      </main>
      <footer>Built with MERN • Simple demo</footer>
    </div>
  );
}
