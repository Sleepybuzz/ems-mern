import React, { useEffect, useState } from 'react';

export default function EmployeeForm({ apiBase, onAdd, editing, onUpdate }) {
  const [form, setForm] = useState({ name:'', role:'', salary:'', email:'' });
  const [errors, setErrors] = useState([]);

  useEffect(()=> {
    if (editing) setForm(editing);
  }, [editing]);

  const validate = () => {
    const errs = [];
    if (!form.name || form.name.length < 2) errs.push('Name must be at least 2 characters');
    if (!form.role) errs.push('Role is required');
    if (!form.salary || Number(form.salary) < 0) errs.push('Salary must be a positive number');
    setErrors(errs);
    return errs.length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      if (editing && editing._id) {
        const res = await fetch(`${apiBase}/employees/${editing._id}`, {
          method: 'PUT',
          headers: {'Content-Type':'application/json'},
          body: JSON.stringify(form)
        });
        const data = await res.json();
        if (!res.ok) { setErrors(data.errors ? data.errors.map(x=>x.msg) : [data.message]); return; }
        onUpdate(data);
      } else {
        const res = await fetch(`${apiBase}/employees`, {
          method: 'POST', headers: {'Content-Type':'application/json'},
          body: JSON.stringify(form)
        });
        const data = await res.json();
        if (!res.ok) { setErrors(data.errors ? data.errors.map(x=>x.msg) : [data.message]); return; }
        onAdd(data);
        setForm({ name:'', role:'', salary:'', email:'' });
      }
    } catch (err) {
      setErrors([err.message]);
    }
  };

  return (
    <section className="card">
      <h2>{editing ? 'Edit Employee' : 'Add Employee'}</h2>
      {errors.length>0 && <div className="errors">{errors.map((e,i)=>(<div key={i}>{e}</div>))}</div>}
      <form onSubmit={submit}>
        <label>Name<input value={form.name} onChange={e=>setForm({...form, name:e.target.value})} /></label>
        <label>Role<input value={form.role} onChange={e=>setForm({...form, role:e.target.value})} /></label>
        <label>Salary<input type="number" value={form.salary} onChange={e=>setForm({...form, salary:e.target.value})} /></label>
        <label>Email<input value={form.email} onChange={e=>setForm({...form, email:e.target.value})} /></label>
        <div className="form-actions">
          <button type="submit">{editing ? 'Update' : 'Add'}</button>
          {editing && <button type="button" onClick={()=>{ onUpdate(editing); }}>Cancel</button>}
        </div>
      </form>
    </section>
  );
}
