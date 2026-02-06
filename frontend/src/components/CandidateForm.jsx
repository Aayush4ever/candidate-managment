import { useEffect, useState } from "react";

const initialState = {
  name: "",
  age: "",
  email: "",
  phone: "",
  skills: "",
  experience: "",
  applied_position: "",
  status: "Applied",
};

export default function CandidateForm({ onSubmit, editingCandidate }) {
  const [form, setForm] = useState(initialState);

  useEffect(() => {
    if (editingCandidate) setForm(editingCandidate);
  }, [editingCandidate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm(initialState);
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>{editingCandidate ? "Edit Candidate" : "Add Candidate"}</h2>

      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
      <input name="age" type="number" placeholder="Age" value={form.age} onChange={handleChange} required />
      <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
      <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />
      <input name="skills" placeholder="Skills" value={form.skills} onChange={handleChange} />
      <input name="experience" type="number" placeholder="Experience (years)" value={form.experience} onChange={handleChange} />
      <input name="applied_position" placeholder="Applied Position" value={form.applied_position} onChange={handleChange} />

      <select name="status" value={form.status} onChange={handleChange}>
        <option>Applied</option>
        <option>Interviewing</option>
        <option>Hired</option>
        <option>Rejected</option>
      </select>

      <button type="submit">
        {editingCandidate ? "Update" : "Create"}
      </button>
    </form>
  );
}
